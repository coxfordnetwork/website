import Link from '@docusaurus/Link'
import { clsx } from 'clsx'
import { useEffect, useRef, useState } from 'react'
import servers from '../data/servers'
import copyText from '../utils/copyText'

function Chevron() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

/** A menu entry that copies to the clipboard and confirms in place. */
function CopyAction({ text, label, onDone }) {
  const [copied, setCopied] = useState(false)

  return (
    <button
      type="button"
      role="menuitem"
      className="tw-w-full tw-text-left tw-px-3 tw-py-2 tw-text-sm tw-bg-transparent tw-cursor-pointer hover:tw-bg-base-200"
      onClick={() => {
        copyText(text)
          .then(() => {
            setCopied(true)
            setTimeout(() => {
              setCopied(false)
              onDone?.()
            }, 1200)
          })
          .catch(() => {})
      }}
    >
      {copied ? 'Copied ✓' : label}
    </button>
  )
}

/**
 * A primary button that copies to the clipboard and confirms in place.
 * Hovering shows the link it copies (see [data-tooltip] in custom.css).
 */
function CopyButton({ text, label, className }) {
  const [copied, setCopied] = useState(false)

  return (
    <button
      type="button"
      data-tooltip={text}
      className={clsx('tw-btn tw-btn-sm !tw-btn-primary tw-whitespace-nowrap', className)}
      onClick={() => {
        copyText(text)
          .then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 1200)
          })
          .catch(() => {})
      }}
    >
      {copied ? 'Copied \u2713' : label}
    </button>
  )
}

/**
 * One instance: its name on the left, a split download button on the right.
 *
 * The link comes from the instance's `external.download` in servers.js. An
 * instance without one shows "Unavailable" rather than a dead button.
 */
function InstanceRow({ instance, minecraft }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const onPointerDown = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)

    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const external = instance.external
  const primaryUrl = external?.download || null
  const version = external?.version || null

  const extraLinks = instance.links || []

  const actions = primaryUrl ? [{ key: 'download', label: 'Download', href: primaryUrl }] : []

  return (
    <div className="tw-flex tw-items-start tw-justify-between tw-gap-4 tw-py-4 tw-border-0 tw-border-b tw-border-solid tw-border-base-300">
      <div className="tw-min-w-0">
        <div className="tw-flex tw-items-center tw-gap-2 tw-flex-wrap">
          {instance.docs ? (
            <Link to={instance.docs} className="tw-font-medium tw-text-base-content">
              {instance.name}
            </Link>
          ) : (
            <span className="tw-font-medium">{instance.name}</span>
          )}
          {version && <span className="tw-badge tw-badge-ghost tw-badge-sm">{version}</span>}
        </div>
        {instance.blurb && <p className="tw-m-0 tw-mt-1 tw-text-sm tw-opacity-70">{instance.blurb}</p>}
      </div>

      <div className="tw-relative tw-shrink-0" ref={wrapRef}>
        {!primaryUrl && <span className="tw-text-sm tw-opacity-70 tw-whitespace-nowrap">Unavailable</span>}

        {/* copyOnly: the file is only useful pasted into a launcher's importer
            (Prism takes a URL and detects the format). A "Download" button would
            hand people a zip nothing opens by double-clicking. `links` adds
            other links, such as the pack's own page, so the row never offers a
            format that would not work. */}
        {primaryUrl && instance.copyOnly && !extraLinks.length && (
          <CopyButton text={primaryUrl} label={instance.copyLabel || 'Copy link'} />
        )}

        {primaryUrl && instance.copyOnly && extraLinks.length > 0 && (
          <>
            <div className="tw-join">
              <CopyButton
                text={primaryUrl}
                label={instance.copyLabel || 'Copy link'}
                className="tw-join-item"
              />
              <button
                type="button"
                className="tw-btn tw-btn-sm !tw-btn-primary tw-join-item tw-px-2"
                aria-haspopup="menu"
                aria-expanded={open}
                aria-label={`More links for ${instance.name}`}
                onClick={() => setOpen((v) => !v)}
              >
                <Chevron />
              </button>
            </div>

            {open && (
              <div
                role="menu"
                className={clsx(
                  'tw-absolute tw-right-0 tw-top-full tw-mt-1 tw-z-20 tw-min-w-[15rem]',
                  'tw-flex tw-flex-col tw-py-1 tw-rounded-xl tw-border tw-border-solid tw-border-base-300 tw-bg-base-100',
                )}
              >
                {extraLinks.map((l) => (
                  <Link
                    key={l.href}
                    role="menuitem"
                    to={l.href}
                    className="tw-px-3 tw-py-2 tw-text-sm tw-text-base-content hover:tw-bg-base-200 !tw-no-underline"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </>
        )}

        {primaryUrl && !instance.copyOnly && (
          <>
            <div className="tw-join">
              {/* `!tw-no-underline` beats `.theme-doc-markdown a`, which would
                  otherwise underline these on a doc page. */}
              <Link
                to={primaryUrl}
                className="tw-btn tw-btn-sm !tw-btn-primary tw-join-item tw-whitespace-nowrap !tw-no-underline"
              >
                Download
              </Link>
              <button
                type="button"
                className="tw-btn tw-btn-sm !tw-btn-primary tw-join-item tw-px-2"
                aria-haspopup="menu"
                aria-expanded={open}
                aria-label={`More downloads for ${instance.name}`}
                onClick={() => setOpen((v) => !v)}
              >
                <Chevron />
              </button>
            </div>

            {open && (
              <div
                role="menu"
                className={clsx(
                  'tw-absolute tw-right-0 tw-top-full tw-mt-1 tw-z-20 tw-min-w-[15rem]',
                  'tw-flex tw-flex-col tw-py-1 tw-rounded-xl tw-border tw-border-solid tw-border-base-300 tw-bg-base-100',
                )}
              >
                {/* Prism is a Minecraft launcher, so it's only named on a
                    Minecraft server's page. */}
                <CopyAction
                  text={primaryUrl}
                  label={minecraft ? 'Copy link (Prism)' : 'Copy link'}
                  onDone={() => setOpen(false)}
                />
                {actions.map((a) => (
                  <Link
                    key={a.key}
                    role="menuitem"
                    to={a.href}
                    className="tw-px-3 tw-py-2 tw-text-sm tw-text-base-content hover:tw-bg-base-200 !tw-no-underline"
                    onClick={() => setOpen(false)}
                  >
                    {a.label}
                  </Link>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

/**
 * The instance table for one server, from its `instances` in servers.js.
 * A server with no instances renders nothing at all, so a vanilla server's
 * page simply doesn't have this section.
 */
export default function InstanceTable({ serverId }) {
  const server = servers.find((s) => s.id === serverId)
  const instances = server?.instances || []
  const minecraft = !server?.game || server.game === 'minecraft'

  if (instances.length === 0) {
    return null
  }

  return (
    <div className="tw-my-6 tw-border-0 tw-border-t tw-border-solid tw-border-base-300">
      {instances.map((instance) => (
        <InstanceRow key={instance.id} instance={instance} minecraft={minecraft} />
      ))}
    </div>
  )
}
