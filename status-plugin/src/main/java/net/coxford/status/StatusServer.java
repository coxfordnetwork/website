package net.coxford.status;

import com.sun.net.httpserver.Headers;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.function.Supplier;

/**
 * A tiny read-only HTTP server for the player count. It has no Bukkit
 * dependency, so it can be run and tested on its own. Two addresses:
 *
 * GET /events   A live stream (server-sent events). It sends the current
 *               status straight away, then again the moment it changes, so
 *               the site updates as soon as someone joins or leaves. Each
 *               message is the same JSON as below.
 *
 * GET /         The current status once, for checking by hand:
 *               200 {"online":true,"players":3,"max":20}   up and ticking
 *               503 {"online":false}                       the plugin is loaded
 *                                                          but the main thread
 *                                                          has stopped ticking
 *
 * When the Minecraft server shuts down, the stream sends {"online":false} and
 * closes. When it is off, nothing is listening, so requests fail outright.
 * Any origin may read it (the numbers are public anyway).
 */
public final class StatusServer {

  /** What the main thread last saw, and when. */
  public record Snapshot(int players, int max, long takenAtMillis) {}

  /** A snapshot older than this means the server has stopped ticking. */
  private static final long STALE_AFTER_MILLIS = 10_000;

  /** Keeps idle streams open through proxies (Cloudflare drops them after 100 s). */
  private static final int HEARTBEAT_SECONDS = 15;

  /** More open streams than this get a 503 instead. */
  private static final int MAX_STREAMS = 1000;

  private static final String OFFLINE = "{\"online\":false}";

  private final HttpServer http;
  private final ExecutorService httpThreads;
  private final Supplier<Snapshot> snapshot;

  // Everything below is only touched on the events thread, which keeps the
  // streams' writes in order without locks.
  private final ScheduledExecutorService events;
  private final List<OutputStream> streams = new ArrayList<>();
  private String lastSent;
  private int secondsSinceHeartbeat;

  public StatusServer(String bind, int port, Supplier<Snapshot> snapshot) throws IOException {
    this.snapshot = snapshot;
    this.http = HttpServer.create(new InetSocketAddress(bind, port), 0);
    this.httpThreads = Executors.newFixedThreadPool(2, daemon("CoxfordStatus-http"));
    this.events = Executors.newSingleThreadScheduledExecutor(daemon("CoxfordStatus-events"));
    http.createContext("/", this::handle);
    http.setExecutor(httpThreads);
  }

  public void start() {
    http.start();
    events.scheduleAtFixedRate(this::everySecond, 1, 1, TimeUnit.SECONDS);
  }

  /** Call when the count may have changed. Returns at once; the send happens off-thread. */
  public void publish() {
    events.execute(this::sendIfChanged);
  }

  /** Tells every open stream the server is going offline, closes them, and stops. */
  public void stop() {
    try {
      events.submit(() -> {
        send(OFFLINE);
        streams.forEach(StatusServer::closeQuietly);
        streams.clear();
      }).get(2, TimeUnit.SECONDS);
    } catch (Exception e) {
      // Shutting down anyway.
    }
    events.shutdownNow();
    http.stop(0);
    httpThreads.shutdownNow();
  }

  private void handle(HttpExchange exchange) throws IOException {
    Headers headers = exchange.getResponseHeaders();
    headers.set("Access-Control-Allow-Origin", "*");
    // no-transform stops proxies (Cloudflare included) from compressing the
    // stream, which would make them hold messages back until a buffer fills.
    headers.set("Cache-Control", "no-store, no-transform");

    String method = exchange.getRequestMethod();
    if (method.equals("OPTIONS")) {
      headers.set("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
      exchange.sendResponseHeaders(204, -1);
      exchange.close();
      return;
    }
    if (!method.equals("GET") && !method.equals("HEAD")) {
      headers.set("Allow", "GET, HEAD, OPTIONS");
      exchange.sendResponseHeaders(405, -1);
      exchange.close();
      return;
    }

    if (exchange.getRequestURI().getPath().equals("/events") && method.equals("GET")) {
      openStream(exchange);
    } else {
      answerOnce(exchange, method);
    }
  }

  private void answerOnce(HttpExchange exchange, String method) throws IOException {
    try {
      String json = currentJson();
      int status = json.equals(OFFLINE) ? 503 : 200;
      byte[] body = json.getBytes(StandardCharsets.UTF_8);
      exchange.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
      if (method.equals("HEAD")) {
        exchange.sendResponseHeaders(status, -1);
        return;
      }
      exchange.sendResponseHeaders(status, body.length);
      try (OutputStream out = exchange.getResponseBody()) {
        out.write(body);
      }
    } finally {
      exchange.close();
    }
  }

  /**
   * Starts a stream and hands it to the events thread, which sends the
   * current status first. The exchange stays open after this returns.
   */
  private void openStream(HttpExchange exchange) throws IOException {
    Headers headers = exchange.getResponseHeaders();
    headers.set("Content-Type", "text/event-stream; charset=utf-8");
    headers.set("X-Accel-Buffering", "no");
    exchange.sendResponseHeaders(200, 0);
    OutputStream out = exchange.getResponseBody();

    events.execute(() -> {
      if (streams.size() >= MAX_STREAMS) {
        closeQuietly(out);
        return;
      }
      String json = currentJson();
      // The browser waits 5 seconds before reconnecting if the stream drops.
      if (write(out, "retry: 5000\n\ndata: " + json + "\n\n")) {
        streams.add(out);
        if (lastSent == null) {
          lastSent = json;
        }
      }
    });
  }

  private void everySecond() {
    sendIfChanged();
    if (++secondsSinceHeartbeat >= HEARTBEAT_SECONDS) {
      secondsSinceHeartbeat = 0;
      streams.removeIf(out -> !write(out, ": still here\n\n"));
    }
  }

  private void sendIfChanged() {
    String json = currentJson();
    if (!json.equals(lastSent)) {
      send(json);
    }
  }

  private void send(String json) {
    lastSent = json;
    streams.removeIf(out -> !write(out, "data: " + json + "\n\n"));
  }

  private String currentJson() {
    Snapshot now = snapshot.get();
    boolean ticking = now != null && System.currentTimeMillis() - now.takenAtMillis() < STALE_AFTER_MILLIS;
    return ticking
        ? "{\"online\":true,\"players\":" + now.players() + ",\"max\":" + now.max() + "}"
        : OFFLINE;
  }

  /** Writes and flushes; false (and the stream closed) if the browser has gone. */
  private static boolean write(OutputStream out, String text) {
    try {
      out.write(text.getBytes(StandardCharsets.UTF_8));
      out.flush();
      return true;
    } catch (IOException e) {
      closeQuietly(out);
      return false;
    }
  }

  private static void closeQuietly(OutputStream out) {
    try {
      out.close();
    } catch (IOException e) {
      // Already gone.
    }
  }

  private static java.util.concurrent.ThreadFactory daemon(String name) {
    return runnable -> {
      Thread thread = new Thread(runnable, name);
      thread.setDaemon(true);
      return thread;
    };
  }
}
