/**
 * What is inside each modpack, so people can see exactly what they are
 * installing before they import it. Rendered by src/components/ModList.jsx on
 * the modpack pages under docs/modpacks/.
 *
 * Mod lists come from the pack repo's packwiz index
 * (minecraft/mods/.index/*.pw.toml): `name` is the mod's own name, `modrinth`
 * its Modrinth project ID (the link goes to modrinth.com/mod/<id>), and `file`
 * the jar in the pack. Grouping is ours. When a pack changes, update its list
 * here too.
 */
const modpacks = {
  'vanilla++': {
    minecraft: '26.3',
    loader: 'Fabric Loader 0.19.5',
    resourcePacks: [{ name: 'Vanilla Tweaks', href: 'https://vanillatweaks.net/' }],
    shaderPacks: [
      { name: 'Complementary Shaders: Reimagined', href: 'https://modrinth.com/shader/complementary-reimagined' },
      { name: 'Euphoria Patches', href: 'https://modrinth.com/mod/euphoria-patches' },
    ],
    groups: [
      {
        group: 'Performance',
        mods: [
          { name: 'Sodium', modrinth: 'AANobbMI', file: 'sodium-fabric-0.9.3-beta.1+mc26.3.jar' },
          { name: 'Sodium Extra', modrinth: 'PtjYWJkn', file: 'sodium-extra-fabric-0.9.4+mc26.3.jar' },
          { name: 'Lithium', modrinth: 'gvQqBUqZ', file: 'lithium-fabric-0.26.2+mc26.3.jar' },
          { name: 'FerriteCore', modrinth: 'uXXizFIs', file: 'ferritecore-9.0.0-fabric.jar' },
          { name: 'EntityCulling', modrinth: 'NNAgCjsB', file: 'entityculling-fabric-1.11.3-mc26.3.jar' },
          { name: 'voxy', modrinth: 'fxxUqruK', file: 'voxy-0.2.20-beta.jar' },
          { name: 'Voxy Extra', modrinth: 'znQnhrkQ', file: 'voxy-extra-0.2.7.jar' },
          { name: 'Bobby', modrinth: 'M08ruV16', file: 'bobby-5.2.16+mc26.3.jar' },
        ],
      },
      {
        group: 'Visuals',
        mods: [
          { name: 'Iris', modrinth: 'YL57xq9U', file: 'iris-fabric-1.11.7+mc26.3.jar' },
          { name: 'Continuity', modrinth: '1IjD5062', file: 'continuity-3.0.1+26.3.jar' },
          { name: '3d-Skin-Layers', modrinth: 'zV5r3pPn', file: 'skinlayers3d-fabric-1.11.4-mc26.3.jar' },
          { name: 'Better Clouds', modrinth: '5srFLIaK', file: 'better-clouds-1.15.0-beta.6+26.3-fabric.jar' },
          { name: 'Better Smoke', modrinth: 'Effrh3ze', file: 'bettersmoke-0.1.2+26.3.jar' },
          { name: 'LambDynamicLights', modrinth: 'yBW8D80W', file: 'lambdynamiclights-4.13.0+26.3.jar' },
          { name: 'Particular ✨ Reforged', modrinth: 'pYFUU6cq', file: 'particular-26.3-Fabric-1.6.1.jar' },
          { name: 'Simple Fog Control', modrinth: 'Glp1bwYc', file: 'simplefog-fabric-26.1-2.0.15.jar' },
        ],
      },
      {
        group: 'Sound and music',
        mods: [
          {
            name: 'Sound Physics Remastered',
            modrinth: 'qyVF9oeo',
            file: 'sound-physics-remastered-fabric-1.5.1+26.3.jar',
          },
          { name: 'c418only', modrinth: 'snRPSpjy', file: 'c418only-1.1.0+26.x.jar' },
        ],
      },
      {
        group: 'Quality of life',
        mods: [
          { name: 'Just Enough Items', modrinth: 'u6dRKJwZ', file: 'jei-26.3-fabric-31.16.0.86.jar' },
          { name: 'Mouse Tweaks', modrinth: 'aC3cM3Vq', file: 'MouseTweaks-fabric-mc26.3-2.31.jar' },
          { name: 'BetterF3', modrinth: '8shC1gFX', file: 'BetterF3-20.0.0-Fabric-26.3.jar' },
          { name: 'Mod Menu', modrinth: 'mOgUt4GM', file: 'modmenu-21.0.0.jar' },
          {
            name: 'Controlify (Controller support)',
            modrinth: 'DOUdJVEm',
            file: 'controlify-3.5.3+mc26.3-universal.jar',
          },
          { name: 'Tree Harvester', modrinth: 'abooMhox', file: 'treeharvester-26.3.0-10.3.jar' },
          { name: 'Cape Command', modrinth: 'Ck0I4Uep', file: 'capecommand-fabric-0.3.2-26.3.jar' },
        ],
      },
      {
        group: 'Libraries (needed by the mods above)',
        mods: [
          { name: 'Fabric API', modrinth: 'P7dR8mSH', file: 'fabric-api-0.164.0+26.3.jar' },
          { name: 'Cloth Config v26.2', modrinth: '9s6osm5g', file: 'cloth-config-fabric-26.3.159.jar' },
          {
            name: 'YetAnotherConfigLib (YACL)',
            modrinth: '1eAoo2KR',
            file: 'yet_another_config_lib_v3-3.9.7+26.3-fabric.jar',
          },
          {
            name: 'Forge Config API Port',
            modrinth: 'ohNO6lps',
            file: 'ForgeConfigAPIPort-v26.3.1-mc26.3.x-Fabric.jar',
          },
          { name: 'Collective', modrinth: 'e0M1UDsY', file: 'collective-26.3.0-8.59.jar' },
          { name: 'BaguetteLib', modrinth: 'OfKzpbRU', file: 'baguettelib-26.3-Fabric-2.0.8.jar' },
          { name: 'Placeholder API', modrinth: 'eXts2L7r', file: 'placeholder-api-3.2.0+26.3.jar' },
          { name: 'MezzConfig', modrinth: '7tEfOcA7', file: 'mezz_config-26.3-fabric-0.6.8.jar' },
        ],
      },
    ],
  },
  // The LegacyConsole repo has no instance files yet; fill this in when they
  // are pushed.
  consolerevamp: null,
}

export default modpacks
