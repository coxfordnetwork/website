/**
 * The servers and their modpacks. The homepage cards, the server table in the
 * docs and the modpack pages all read from this list.
 *
 * To add a server, add an entry here, give it a page under docs/servers/, and
 * list that page in sidebars.js.
 *
 * Fields:
 * - name, platform, version, address: the first line of the server's card.
 *   `version` is the game version the server accepts.
 * - statusUrl:  where the server's CoxfordStatus plugin answers over HTTPS
 *               (see status-plugin/README.md). With it, the card shows a
 *               green, yellow or red dot and the player count. Leave it out
 *               for a server without the plugin, and no dot is shown.
 * - status:     'planned' shows the card with *** for the address, for a
 *               server that isn't up yet. Remove it once the server is running.
 * - docs:       the server's docs page.
 * - instances:  the server's modpacks, shown on its card and in the table on
 *               its docs page. Each is
 *                 { id, name, blurb?, docs?, external: { version?, url, download } }
 *               `url` is the pack's repository, `download` the file itself,
 *               and `docs` the pack's page under docs/modpacks/.
 *               `copyOnly: true` (with an optional `copyLabel`) shows a copy
 *               button for the link instead of a Download menu, for files that
 *               get pasted into a launcher. `links: [{ label, href }]` adds
 *               more links next to it.
 */
const servers = [
  {
    id: 'minecraft',
    name: 'CoxfordMC',
    platform: 'Minecraft',
    address: 'mc.coxford.net',
    statusUrl: 'https://coxford.net/status/',
    maintenanceUrl: 'https://coxford.net/live/maintenance.json',
    version: '26.4',
    docs: '/docs/servers/minecraft/',
    instances: [
      {
        id: 'vanilla++',
        name: 'Vanilla++',
        blurb: 'Vanilla Minecraft, but with some quality-of-life enhancements.',
        // Copy-and-paste into Prism / Modrinth App. `download` is GitHub's zip
        // of the repo's main branch, so it never changes and always serves the
        // latest push. The last path segment is free text: Prism names the
        // imported instance after it, so keep it as the pack's name.
        // The repo must stay public, because Prism can't log in to GitHub.
        docs: '/docs/modpacks/vanilla-plus-plus/',
        copyOnly: true,
        copyLabel: 'Copy link',
        external: {
          url: 'https://github.com/coxfordnetwork/VanillaPlusPlus',
          download: 'https://github.com/coxfordnetwork/VanillaPlusPlus/archive/main/Vanilla++.zip',
        },
      },
      {
        id: 'consolerevamp',
        name: 'LegacyConsole',
        blurb: 'Modern Minecraft, but modded to feel like old-school Xbox 360 Edition.',
        // Same mod list as BasicallyVanilla plus Controlify, on the same
        // Minecraft version, so it joins exactly like BasicallyVanilla does.
        // Same GitHub main-branch zip scheme as Vanilla++ above. The import
        // only works once the instance files are pushed to the repo.
        docs: '/docs/modpacks/legacyconsole/',
        copyOnly: true,
        copyLabel: 'Copy link',
        external: {
          url: 'https://github.com/coxfordnetwork/LegacyConsole',
          download: 'https://github.com/coxfordnetwork/LegacyConsole/archive/main/LegacyConsole.zip',
        },
      },
    ],
  },
]

export default servers
