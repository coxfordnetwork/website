import { useCallback, useEffect, useState } from 'react'

import galleries from '../data/gallery'

/**
 * A server's screenshots: a grid of thumbnails that open full-size.
 *
 * The images come from static/img/gallery/<serverId>/ (see data/gallery.js).
 * With no images in the folder this renders nothing, so the page never shows
 * an empty gallery.
 */
export default function Gallery({ serverId }) {
  const images = galleries[serverId] || []
  const [index, setIndex] = useState(null)
  const open = index !== null

  const step = useCallback(
    (by) => setIndex((i) => (i === null ? i : (i + by + images.length) % images.length)),
    [images.length],
  )

  useEffect(() => {
    if (!open) {
      return undefined
    }

    function onKeyDown(e) {
      if (e.key === 'Escape') {
        setIndex(null)
      } else if (e.key === 'ArrowRight') {
        step(1)
      } else if (e.key === 'ArrowLeft') {
        step(-1)
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, step])

  if (!images.length) {
    return null
  }

  const current = open ? images[index] : null

  return (
    <>
      <div className="tw-grid tw-grid-cols-2 md:tw-grid-cols-3 tw-gap-2 tw-my-6">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            className="tw-p-0 tw-border tw-border-solid tw-border-base-300 tw-rounded-xl tw-overflow-hidden tw-bg-base-200 tw-cursor-zoom-in tw-aspect-video"
            aria-label={img.caption ? `View screenshot: ${img.caption}` : `View screenshot ${i + 1}`}
            onClick={() => setIndex(i)}
          >
            <img
              src={img.src}
              alt={img.caption}
              loading="lazy"
              className="tw-block tw-w-full tw-h-full tw-object-cover tw-transition-transform hover:tw-scale-105"
            />
          </button>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.caption || 'Screenshot'}
          className="tw-fixed tw-inset-0 tw-z-[1000] tw-flex tw-flex-col tw-items-center tw-justify-center tw-gap-3 tw-p-4 tw-bg-black/90 tw-cursor-zoom-out"
          onClick={() => setIndex(null)}
        >
          <img
            src={current.src}
            alt={current.caption}
            className="tw-max-w-full tw-max-h-[80vh] tw-object-contain tw-rounded-lg"
          />

          <div
            className="tw-flex tw-items-center tw-gap-3 tw-text-white tw-text-sm tw-cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            {images.length > 1 && (
              <button type="button" className="tw-btn tw-btn-sm" aria-label="Previous screenshot" onClick={() => step(-1)}>
                ←
              </button>
            )}
            <span>
              {current.caption}
              {current.caption && images.length > 1 ? ' · ' : ''}
              {images.length > 1 ? `${index + 1} / ${images.length}` : ''}
            </span>
            {images.length > 1 && (
              <button type="button" className="tw-btn tw-btn-sm" aria-label="Next screenshot" onClick={() => step(1)}>
                →
              </button>
            )}
            <button type="button" className="tw-btn tw-btn-sm" onClick={() => setIndex(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}
