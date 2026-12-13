import { useEffect, useState } from 'react'

/** No answer within this long after connecting counts as offline. */
const CONNECT_TIMEOUT_MS = 5000

/** After the plugin refuses the stream outright (e.g. the tunnel is up but the
    server isn't), try again this often. */
const RETRY_MS = 10000

/**
 * Live status for a server that has a `statusUrl` in servers.js: the address
 * of its CoxfordStatus plugin (see status-plugin/). Returns one of
 *
 *   { status: 'none' }                      no statusUrl, or a planned server
 *   { status: 'pinging' }                   still waiting for the first answer
 *   { status: 'online', players, max }
 *   { status: 'offline' }                   no answer within 5 seconds, or the
 *                                           connection dropped
 *
 * It keeps one connection open to the plugin's /events stream, which sends the
 * status straight away and again the moment anyone joins or leaves. If the
 * connection drops (the server stopped or crashed) the status goes offline at
 * once, and the browser keeps trying to reconnect, so it turns green again on
 * its own when the server is back. The connection is closed while the tab is
 * hidden and reopened when it comes back into view, which keeps showing the
 * last status until the first answer arrives.
 */
export function useServerStatus(server) {
  const url = server?.status === 'planned' ? null : server?.statusUrl || null
  const [state, setState] = useState({ status: url ? 'pinging' : 'none' })

  useEffect(() => {
    if (!url || typeof EventSource === 'undefined') {
      return undefined
    }

    const eventsUrl = new URL('events', url).href
    let source = null
    let connectTimer = null
    let retryTimer = null

    function connect() {
      if (source || document.hidden) {
        return
      }
      source = new EventSource(eventsUrl)
      connectTimer = setTimeout(() => setState({ status: 'offline' }), CONNECT_TIMEOUT_MS)

      source.onmessage = (event) => {
        clearTimeout(connectTimer)
        try {
          const data = JSON.parse(event.data)
          setState(data.online ? { status: 'online', players: data.players, max: data.max } : { status: 'offline' })
        } catch {
          setState({ status: 'offline' })
        }
      }

      source.onerror = () => {
        clearTimeout(connectTimer)
        setState({ status: 'offline' })
        // A dropped connection is retried by the browser itself. An error
        // response (a 502 from the tunnel, say) closes it for good, so start
        // a new one later.
        if (source.readyState === EventSource.CLOSED) {
          source = null
          retryTimer = setTimeout(connect, RETRY_MS)
        }
      }
    }

    function disconnect() {
      source?.close()
      source = null
      clearTimeout(connectTimer)
      clearTimeout(retryTimer)
    }

    function onVisibilityChange() {
      if (document.hidden) {
        disconnect()
      } else {
        connect()
      }
    }

    connect()
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      disconnect()
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [url])

  const maintenance = useMaintenance(server)
  return maintenance && state.status !== 'none' ? { status: 'maintenance' } : state
}

/** How often to re-check the maintenance flag while the page is visible. */
const MAINTENANCE_POLL_MS = 15000

/**
 * True while the server is in maintenance mode (/maintenance on). The server writes a small
 * JSON flag to `maintenanceUrl` (coxford.net/live/maintenance.json); re-checked every 15 seconds.
 */
function useMaintenance(server) {
  const url = server?.status === 'planned' ? null : server?.maintenanceUrl || null
  const [on, setOn] = useState(false)

  useEffect(() => {
    if (!url) return undefined
    let alive = true
    let timer = null
    async function check() {
      if (!document.hidden) {
        try {
          const r = await fetch(`${url}?t=${Date.now()}`, { cache: 'no-store' })
          if (r.ok && alive) setOn(Boolean((await r.json()).maintenance))
        } catch {
          /* can't reach it: keep the last answer */
        }
      }
      if (alive) timer = setTimeout(check, MAINTENANCE_POLL_MS)
    }
    check()
    return () => {
      alive = false
      clearTimeout(timer)
    }
  }, [url])

  return on
}
