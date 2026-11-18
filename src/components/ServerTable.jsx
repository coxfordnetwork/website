import Link from '@docusaurus/Link'
import servers from '../data/servers'

/** Every server in servers.js as one table row: name, game, address. */
export default function ServerTable() {
  return (
    <table>
      <thead>
        <tr>
          <th>Server</th>
          <th>Game</th>
          <th>Address</th>
        </tr>
      </thead>
      <tbody>
        {servers.map((server) => (
          <tr key={server.id}>
            <td>
              <Link to={server.docs}>{server.name}</Link>
            </td>
            <td>
              {server.platform}
              {server.version ? ` ${server.version}` : ''}
            </td>
            <td>
              <code>{server.address}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
