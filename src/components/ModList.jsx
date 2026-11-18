import Link from '@docusaurus/Link'
import modpacks from '../data/modpacks'
import servers from '../data/servers'
import CopyButton from './CopyButton'

function findInstance(packId) {
  for (const server of servers) {
    const instance = (server.instances || []).find((i) => i.id === packId)
    if (instance) {
      return { server, instance }
    }
  }
  return {}
}

/**
 * A modpack page's facts and contents: what it runs on, where its files live,
 * its import link, and every mod in it with a link to the mod's own page. The
 * facts come from servers.js, the contents from data/modpacks.js.
 */
export default function ModList({ packId }) {
  const { server, instance } = findInstance(packId)
  const pack = modpacks[packId]

  if (!instance) {
    return null
  }

  const count = pack ? pack.groups.reduce((n, g) => n + g.mods.length, 0) : 0

  return (
    <>
      <table className="pack-facts">
        <tbody>
          <tr>
            <th scope="row">Server</th>
            <td>
              <Link to={server.docs}>{server.name}</Link>
            </td>
          </tr>
          {pack && (
            <>
              <tr>
                <th scope="row">Minecraft</th>
                <td>{pack.minecraft}</td>
              </tr>
              <tr>
                <th scope="row">Loader</th>
                <td>{pack.loader}</td>
              </tr>
            </>
          )}
          <tr>
            <th scope="row">Source</th>
            <td>
              <Link href={instance.external.url}>{instance.external.url.replace('https://', '')}</Link>
            </td>
          </tr>
          <tr>
            <th scope="row">Import link</th>
            <td>
              <CopyButton
                text={instance.external.download}
                tooltip={instance.external.download}
                label="Copy link"
                className="tw-btn-sm"
              />
            </td>
          </tr>
        </tbody>
      </table>

      {pack ? (
        <>
          <h2 id="whats-inside">What's inside</h2>
          <p>
            {count} mods, all from <Link href="https://modrinth.com/">Modrinth</Link>. Each name links to its
            Modrinth page.
          </p>
          {pack.groups.map((group) => (
            <section key={group.group}>
              <h3>{group.group}</h3>
              <ul className="mod-list">
                {group.mods.map((mod) => (
                  <li key={mod.file}>
                    <Link href={`https://modrinth.com/mod/${mod.modrinth}`}>{mod.name}</Link>
                    <span className="mod-file">{mod.file}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {(pack.resourcePacks?.length > 0 || pack.shaderPacks?.length > 0) && (
            <>
              <h3>Resource and shader packs</h3>
              <ul className="mod-list">
                {[...(pack.resourcePacks || []), ...(pack.shaderPacks || [])].map((p) => (
                  <li key={p.name}>
                    <Link href={p.href}>{p.name}</Link>
                  </li>
                ))}
              </ul>
            </>
          )}
        </>
      ) : (
        <p>
          The instance files aren't in the repository yet, so the import link doesn't work. The mod list goes here
          once they are.
        </p>
      )}
    </>
  )
}
