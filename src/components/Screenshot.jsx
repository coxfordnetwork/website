import { useRef } from 'react'

/**
 * A screenshot shown small in the text that opens full size over the page
 * when clicked. A click anywhere or Escape closes it. Uses a native <dialog>,
 * which handles Escape, the dimmed backdrop and returning focus.
 */
export default function Screenshot({ src, alt }) {
  const dialog = useRef(null)

  return (
    <>
      <button type="button" className="screenshot" onClick={() => dialog.current?.showModal()}>
        <img src={src} alt={alt} />
      </button>
      <dialog ref={dialog} className="screenshot-dialog" onClick={() => dialog.current?.close()}>
        <img src={src} alt={alt} />
      </dialog>
    </>
  )
}
