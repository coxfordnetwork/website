# CoxfordStatus

A Paper plugin that tells coxford.net whether the server is up and how many players are on. It runs a small HTTP server with two addresses:

- `/events` is a live stream (server-sent events) that the site keeps open. It sends the status as soon as the page connects, then again the moment anyone joins or leaves, so the count on the site changes straight away.
- `/` answers once, for checking by hand.

Both send the same JSON:

```json
{"online":true,"players":3,"max":20}
```

The site shows:

- **Green** with the count (`0/10` when nobody is on) while the server is up.
- **Yellow** while it's still waiting for the first answer.
- **Red** if there's no answer within 5 seconds, or the connection drops. The page keeps trying to reconnect and turns green again by itself when the server comes back.

When the server shuts down, the plugin sends `{"online":false}` and closes the stream, so the site goes red at once. If the server's main thread stops ticking for 10 seconds, it sends `{"online":false}` too, and `/` answers `503`.

The plugin only reads the player count. It doesn't take commands or show player names.

## Build

```bash
mvn package
```

The jar is `target/CoxfordStatus-1.0.0.jar`. It needs Java 21 or newer, which any current Paper server already runs on.

## Install

1. Put the jar in the server's `plugins/` folder and restart.
2. The console should say `Serving the player count on http://0.0.0.0:25580/`.
3. On the server machine, `curl http://127.0.0.1:25580/` should print the JSON above.

`plugins/CoxfordStatus/config.yml` sets the address and port. By default it listens on every interface, so anything that can reach the server on port 25580 can read it.

## Put it on HTTPS

Browsers won't let an HTTPS page like coxford.net open a plain `http://` address, so the site can't read the plugin directly, however reachable the server is. It reads `https://status.coxford.net/` instead (`statusUrl` in `src/data/servers.js`). Cloudflare already runs the DNS for coxford.net, so it can serve that address and pass each request on to the plugin. Nothing else has to run on the server.

1. Open TCP port 25580 to the server the same way 25565 is open: a port forward on the router, or the host's firewall or panel.
2. In the Cloudflare dashboard for coxford.net, open **DNS → Records** and add a `CNAME` record named `status` that points to `mc.coxford.net`, with the proxy turned on (orange cloud).
3. Under **Rules**, create an **Origin Rule**: when the hostname equals `status.coxford.net`, rewrite the destination port to `25580`.
4. Under **Rules**, create a **Configuration Rule**: when the hostname equals `status.coxford.net`, set SSL to **Flexible**. Browsers still get HTTPS. Only the hop from Cloudflare to the plugin is plain HTTP, and it carries nothing but the player count.

Opening `https://status.coxford.net/` should then show the JSON, and the site turns green by itself. If the site shows the server as offline while it's up, check that address first.

### If you can't open a port

A Cloudflare Tunnel connects out from the server, so no port has to be open. Use it instead of steps 1 to 4, and delete the `status` record first if you already added it.

1. In the Cloudflare dashboard, open **Zero Trust**, then **Networks → Tunnels**, and create a tunnel of type **Cloudflared**.
2. Pick the server machine's operating system and run the install command it shows on that machine. It installs `cloudflared` as a service that starts with the machine.
3. Add a public hostname: subdomain `status`, domain `coxford.net`, service type `HTTP`, URL `localhost:25580`.
