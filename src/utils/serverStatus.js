import { useEffect, useState } from 'react'

const TIMEOUT_MS = 5000
const INTERVAL_MS = 30000

/**
 * Live status for a server that has a `statusUrl` in servers.js: the address
 * of its CoxfordStatus plugin (see status-plugin/). Returns one of
 *
 *   { status: 'none' }                      no statusUrl, or a planned server
 *   { status: 'pinging' }                   the first check hasn't answered yet
 *   { status: 'online', players, max }
 *   { status: 'offline' }                   no answer within 5 seconds, or an error
 *
 * It checks again every 30 seconds while the tab is visible, and right away
 * when the tab comes back into view. Later checks keep showing the last result
 * until they answer, so the dot doesn't flash yellow every 30 seconds.
 */
export function useServerStatus(server) {
  const url = server?.status === 'planned' ? null : server?.statusUrl || null
  const [state, setState] = useState({ status: url ? 'pinging' : 'none' })

  useEffect(() => {
    if (!url) {
      return undefined
    }

    let cancelled = false

    const check = () => {
      if (document.hidden) {
        return
      }
      fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(TIMEOUT_MS) })
        .then((res) => (res.ok ? res.json() : Promise.reject(new Error(`HTTP ${res.status}`))))
        .then((data) => {
          if (!cancelled) {
            setState(data.online ? { status: 'online', players: data.players, max: data.max } : { status: 'offline' })
          }
        })
        .catch(() => {
          if (!cancelled) {
            setState({ status: 'offline' })
          }
        })
    }

    check()
    const timer = setInterval(check, INTERVAL_MS)
    document.addEventListener('visibilitychange', check)

    return () => {
      cancelled = true
      clearInterval(timer)
      document.removeEventListener('visibilitychange', check)
    }
  }, [url])

  return state
}
