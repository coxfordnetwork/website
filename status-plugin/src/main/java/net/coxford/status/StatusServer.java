package net.coxford.status;

import com.sun.net.httpserver.Headers;
import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpServer;
import java.io.IOException;
import java.io.OutputStream;
import java.net.InetSocketAddress;
import java.nio.charset.StandardCharsets;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.function.Supplier;

/**
 * A tiny read-only HTTP server that answers every GET with the current player
 * count as JSON. It has no Bukkit dependency, so it can be run and tested on
 * its own.
 *
 * 200 {"online":true,"players":3,"max":20}   the server is up and ticking
 * 503 {"online":false}                       the plugin is loaded but the main
 *                                            thread has stopped ticking
 *
 * When the Minecraft server is off, nothing is listening, so the request fails
 * outright. Any origin may read it (the numbers are public anyway).
 */
public final class StatusServer {

  /** What the main thread last saw, and when. */
  public record Snapshot(int players, int max, long takenAtMillis) {}

  /** A snapshot older than this means the server has stopped ticking. */
  private static final long STALE_AFTER_MILLIS = 10_000;

  private final HttpServer http;
  private final ExecutorService executor;
  private final Supplier<Snapshot> snapshot;

  public StatusServer(String bind, int port, Supplier<Snapshot> snapshot) throws IOException {
    this.snapshot = snapshot;
    this.http = HttpServer.create(new InetSocketAddress(bind, port), 0);
    this.executor = Executors.newFixedThreadPool(2, runnable -> {
      Thread thread = new Thread(runnable, "CoxfordStatus-http");
      thread.setDaemon(true);
      return thread;
    });
    http.createContext("/", this::handle);
    http.setExecutor(executor);
  }

  public void start() {
    http.start();
  }

  public void stop() {
    http.stop(0);
    executor.shutdownNow();
  }

  private void handle(HttpExchange exchange) throws IOException {
    try {
      Headers headers = exchange.getResponseHeaders();
      headers.set("Access-Control-Allow-Origin", "*");
      headers.set("Cache-Control", "no-store");

      String method = exchange.getRequestMethod();
      if (method.equals("OPTIONS")) {
        headers.set("Access-Control-Allow-Methods", "GET, HEAD, OPTIONS");
        exchange.sendResponseHeaders(204, -1);
        return;
      }
      if (!method.equals("GET") && !method.equals("HEAD")) {
        headers.set("Allow", "GET, HEAD, OPTIONS");
        exchange.sendResponseHeaders(405, -1);
        return;
      }

      Snapshot now = snapshot.get();
      boolean ticking = now != null && System.currentTimeMillis() - now.takenAtMillis() < STALE_AFTER_MILLIS;
      int status = ticking ? 200 : 503;
      String json = ticking
          ? "{\"online\":true,\"players\":" + now.players() + ",\"max\":" + now.max() + "}"
          : "{\"online\":false}";
      byte[] body = json.getBytes(StandardCharsets.UTF_8);

      headers.set("Content-Type", "application/json; charset=utf-8");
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
}
