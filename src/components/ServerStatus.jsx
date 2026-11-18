import Link from '@docusaurus/Link'
import servers from '../data/servers'
import CopyButton from './CopyButton'
import styles from './ServerStatus.module.css'

const MASK = '***'

/**
 * One card per server in servers.js. The first line has the name, platform,
 * version and address; the server's modpacks are listed under it, each with
 * its import button. A `planned` server shows *** instead of its address.
 */
function ServerCard({ server }) {
  const planned = server.status === 'planned'
  const instances = server.instances || []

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
          <code>{planned ? MASK : server.address}</code>
          {!planned && (
            <CopyButton text={server.address} className="tw-btn-sm tw-btn-primary" title="Copy server address" />
          )}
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
                      label={instance.copyLabel || 'Copy link'}
                      className="tw-btn-sm tw-btn-primary tw-whitespace-nowrap"
                    />
                  )}
                  {download && !instance.copyOnly && (
                    <Link href={download} className="tw-btn tw-btn-sm tw-btn-primary tw-normal-case tw-whitespace-nowrap">
                      Download
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      )}

      <Link to={server.docs} className={styles.more}>
        More
      </Link>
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
