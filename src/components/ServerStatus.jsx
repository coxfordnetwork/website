import Link from '@docusaurus/Link'
import { clsx } from 'clsx'
import servers from '../data/servers'
import { useServerStatus } from '../utils/serverStatus'
import CopyButton from './CopyButton'
import styles from './ServerStatus.module.css'

const MASK = '***'

const LABELS = { pinging: 'Checking', online: 'Online', offline: 'Offline', maintenance: 'Maintenance' }

/**
 * A frowning face drawn in the text color, with lines about as thick as the
 * letters beside it. The ☹ character's size and weight vary too much between
 * fonts, so it's drawn here instead.
 */
function SadFace() {
  return (
    <svg className={styles.sad} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.75" fill="none" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="8.75" cy="9.75" r="1.25" fill="currentColor" />
      <circle cx="15.25" cy="9.75" r="1.25" fill="currentColor" />
      <path d="M8 16.75c1-1.5 2.4-2.25 4-2.25s3 .75 4 2.25" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

/** Green, yellow or red dot: the player count beside green, "Offline" beside red. */
function Presence({ live }) {
  return (
    <span className={styles.presence} title={LABELS[live.status]}>
      <span className={clsx(styles.dot, styles[live.status])} aria-hidden="true" />
      {live.status !== 'offline' && <span className="tw-sr-only">{LABELS[live.status]}</span>}
      {live.status === 'online' && (
        <span className={styles.players}>
          {live.players}/{live.max}
        </span>
      )}
      {live.status === 'maintenance' && <span className={styles.players}>Maintenance</span>}
      {live.status === 'offline' && (
        <span className={styles.players}>
          Offline <SadFace />
        </span>
      )}
    </span>
  )
}

/**
 * One card per server in servers.js. The first line has the name, platform,
 * version, a live status dot when the server has a `statusUrl`, the address
 * with Copy IP, and Read More (its docs page). The server's modpacks are listed
 * under it, each with its import button. A `planned` server shows *** instead
 * of its address.
 */
function ServerCard({ server }) {
  const planned = server.status === 'planned'
  const instances = server.instances || []
  const live = useServerStatus(server)

  return (
    <article className={styles.card}>
      <div className={styles.head}>
        <h3 className={styles.name}>
          <Link to={server.docs}>{server.name}</Link>
        </h3>
        <span className={styles.meta}>
          {[server.platform, server.version, planned && 'Planned'].filter(Boolean).join(' · ')}
        </span>
        <span className={styles.address}>
          {live.status !== 'none' && <Presence live={live} />}
          <code>{planned ? MASK : server.address}</code>
          {!planned && (
            <CopyButton
              text={server.address}
              label="Copy IP"
              className="tw-btn-primary tw-whitespace-nowrap"
              title="Copy server address"
            />
          )}
          <Link to={server.docs} className={`tw-btn tw-normal-case tw-whitespace-nowrap ${styles.more}`}>
            Read More
          </Link>
        </span>
      </div>

      {instances.length > 0 && (
        <div className={styles.packs}>
          <h4 className={styles.label}>Modpacks</h4>
          <ul>
            {instances.map((instance) => {
              const download = instance.external?.download
              return (
                <li key={instance.id}>
                  <div className={styles.pack}>
                    {instance.docs ? <Link to={instance.docs}>{instance.name}</Link> : instance.name}
                    {instance.blurb && <span className={styles.blurb}>{instance.blurb}</span>}
                  </div>
                  {download && instance.copyOnly && (
                    <CopyButton
                      text={download}
                      tooltip={download}
                      label={instance.copyLabel || 'Copy link'}
                      className="tw-btn-primary tw-whitespace-nowrap"
                    />
                  )}
                  {download && !instance.copyOnly && (
                    <Link href={download} className="tw-btn tw-btn-primary tw-normal-case tw-whitespace-nowrap">
                      Download
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </article>
  )
}

export default function ServerStatus() {
  return (
    <div className={styles.list}>
      {servers.map((server) => (
        <ServerCard key={server.id} server={server} />
      ))}
    </div>
  )
}
