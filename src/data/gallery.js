/**
 * Screenshot galleries, one per server id.
 *
 * Each gallery is a folder under static/img/gallery/. Every image dropped in
 * the folder shows up automatically, with nothing to list here. Files sort by
 * name, and the caption comes from the name: `02-spawn-at-night.jpg` reads
 * "Spawn at night".
 *
 * To add a gallery for another server, create its folder and add a line below.
 * `require.context` is resolved at build time, so the path AND the file pattern
 * must be written out literally in each call. A shared constant is ignored and
 * every file in the folder (the README included) gets bundled as an image.
 */

function load(ctx) {
  return ctx
    .keys()
    // The same file can be listed under two spellings ('./a.png' and the full
    // path); keep the relative one.
    .filter((key) => key.startsWith('./'))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((key) => {
      const mod = ctx(key)
      return { src: mod.default || mod, caption: caption(key) }
    })
}

function caption(key) {
  const words = key
    .replace(/^\.\//, '')
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[-_ ]*/, '')
    .replace(/[-_]+/g, ' ')
    .trim()
  return words ? words[0].toUpperCase() + words.slice(1) : ''
}

const galleries = {
  minecraft: load(require.context('@site/static/img/gallery/minecraft', false, /\.(png|jpe?g|webp|avif|gif)$/i)),
}

export default galleries
