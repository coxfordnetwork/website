# coxford.net

Published by GitHub Pages on every push to `main` (`.github/workflows/deploy.yml`).

```bash
pnpm install
pnpm start      # dev server
pnpm run build  # production build
```

- Servers and their instances (modpack import links): `src/data/servers.js`
- What's inside each modpack: `src/data/modpacks.js`
- Docs: `docs/`, sidebar in `sidebars.js`
- Screenshots: drop images into `static/img/gallery/<server id>/`; they appear on that server's page automatically
- The online dot and player count on the homepage come from the server plugin in `status-plugin/` (setup in its README)

## Updating a modpack

Each modpack is a Prism Launcher instance in its own public GitHub repository. Its import link is GitHub's zip of the repository's `main` branch, so pushing to `main` ships the new build and the link stays the same. When the mods change, update the pack's list in `src/data/modpacks.js` too.
