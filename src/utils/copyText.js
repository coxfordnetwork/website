/**
 * Copies `text` to the clipboard. Resolves when it worked, rejects when it
 * didn't, and never throws an uncaught error.
 *
 * The async Clipboard API refuses in some situations (the document isn't
 * focused, an insecure origin, some embedded browsers), so this falls back to
 * the older selection-based copy before giving up.
 */
export default function copyText(text) {
  return Promise.resolve()
    .then(() => navigator.clipboard.writeText(text))
    .catch(() => {
      if (!legacyCopy(text)) {
        throw new Error('Copy failed')
      }
    })
}

function legacyCopy(text) {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  area.remove()
  return ok
}
