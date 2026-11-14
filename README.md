# coxford.net

Published by GitHub Pages on every push to `main` (`.github/workflows/deploy.yml`).

```bash
pnpm install
pnpm start      # dev server
pnpm run build  # production build
```

- Servers and their instances (modpack download links): `src/data/servers.js`
- Docs: `docs/`, sidebar in `sidebars.js`
- Screenshots: drop images into `static/img/gallery/<server id>/`; they appear on that server's page automatically

## Updating a modpack

Each instance is a Prism Launcher instance, zipped, hosted as a single file on Google Drive. The site links to that file by its ID, so to ship a new build, replace the file in place: upload the new zip with the same name and choose **Replace existing file** (or right-click → File information → Manage versions → Upload new version). The link stays the same and the site needs no change. Uploading it as a new file gives it a new ID, and `servers.js` would need the new link.
