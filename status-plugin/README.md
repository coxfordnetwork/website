# CoxfordStatus

A Paper plugin that tells coxford.net whether the server is up and how many players are on. It runs a small HTTP server that answers every request with:

```json
{"online":true,"players":3,"max":20}
```

If the server's main thread stops ticking for 10 seconds, it answers `503 {"online":false}`. When the Minecraft server is off, nothing answers at all. The site shows a green dot and the count for the first, and red for the other two. It shows yellow while it waits, and gives up after 5 seconds.

The endpoint only reads the player count. It doesn't take commands or show player names.

## Build

```bash
mvn package
```

The jar is `target/CoxfordStatus-1.0.0.jar`. It needs Java 21 or newer, which any current Paper server already runs on.

## Install

1. Put the jar in the server's `plugins/` folder and restart.
2. The console should say `Serving the player count on http://127.0.0.1:25580/`.
3. On the server machine, `curl http://127.0.0.1:25580/` should print the JSON above.

`plugins/CoxfordStatus/config.yml` sets the address and port. By default it only listens on 127.0.0.1, so it isn't reachable from outside the machine until step 4.

## Put it on HTTPS

coxford.net is served over HTTPS, and browsers block an HTTPS page from fetching a plain `http://` address. The site expects the plugin at `https://status.coxford.net/` (`statusUrl` in `src/data/servers.js`). The DNS for coxford.net is on Cloudflare, so a Cloudflare Tunnel does this without opening a port.

On the machine that runs the Minecraft server, with `cloudflared` installed and logged in (`cloudflared tunnel login`):

```bash
cloudflared tunnel create coxford-status
cloudflared tunnel route dns coxford-status status.coxford.net
```

Then create `~/.cloudflared/config.yml`, using the tunnel ID that `create` printed:

```yaml
tunnel: coxford-status
credentials-file: /path/to/.cloudflared/<tunnel-id>.json
ingress:
  - hostname: status.coxford.net
    service: http://127.0.0.1:25580
  - service: http_status:404
```

Run it with `cloudflared tunnel run coxford-status`, or install it as a service so it starts with the machine (`cloudflared service install`). Opening `https://status.coxford.net/` in a browser should then show the JSON.

If the tunnel isn't running, the site shows the server as offline even when it's up.
