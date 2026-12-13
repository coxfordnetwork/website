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
    minecraft: '26.4',
    loader: 'Fabric Loader 0.20.1',
    resourcePacks: [{ name: 'Vanilla Tweaks', href: 'https://vanillatweaks.net/' }],
    shaderPacks: [
      { name: 'Complementary Shaders: Reimagined', href: 'https://modrinth.com/shader/complementary-reimagined' },
      { name: 'Euphoria Patches', href: 'https://modrinth.com/mod/euphoria-patches' },
    ],
    groups: [
      {
        group: 'Performance',
        mods: [
          { name: 'Sodium', modrinth: 'AANobbMI', file: 'sodium-fabric-0.9.4+mc26.4.jar' },
          { name: 'Sodium Extra', modrinth: 'PtjYWJkn', file: 'sodium-extra-fabric-0.9.9+mc26.4.jar' },
          { name: 'Lithium', modrinth: 'gvQqBUqZ', file: 'lithium-fabric-0.27.0+mc26.4.jar' },
          { name: 'FerriteCore', modrinth: 'uXXizFIs', file: 'ferritecore-9.0.0-fabric.jar' },
          { name: 'EntityCulling', modrinth: 'NNAgCjsB', file: 'entityculling-fabric-1.12.3-mc26.4.jar' },
          { name: 'Bobby', modrinth: 'M08ruV16', file: 'bobby-5.2.18+mc26.4.jar' },
        ],
      },
      {
        group: 'Visuals',
        mods: [
          { name: 'Iris', modrinth: 'YL57xq9U', file: 'iris-fabric-1.12.4+mc26.4.jar' },
          { name: '3d-Skin-Layers', modrinth: 'zV5r3pPn', file: 'skinlayers3d-fabric-1.12.0-mc26.4.jar' },
          { name: 'LambDynamicLights', modrinth: 'yBW8D80W', file: 'lambdynamiclights-4.14.0+26.4.jar' },
          { name: 'Simple Fog Control', modrinth: 'Glp1bwYc', file: 'simplefog-fabric-26.1-2.0.15.jar' },
        ],
      },
      {
        group: 'Sound and voice chat',
        mods: [
          {
            name: 'Sound Physics Remastered',
            modrinth: 'qyVF9oeo',
            file: 'sound-physics-remastered-fabric-1.5.4+26.4.jar',
          },
          { name: 'Simple Voice Chat', modrinth: '9eGKb6K1', file: 'voicechat-fabric-2.6.28+26.4.jar' },
        ],
      },
      {
        group: 'Quality of life',
        mods: [
          { name: 'Just Enough Items', modrinth: 'u6dRKJwZ', file: 'jei-26.4-fabric-32.3.0.7.jar' },
          { name: 'Mouse Tweaks', modrinth: 'aC3cM3Vq', file: 'MouseTweaks-fabric-mc26.4-2.32.jar' },
          { name: 'Mod Menu', modrinth: 'mOgUt4GM', file: 'modmenu-22.0.0-rc.1.jar' },
          {
            name: 'Controlify (Controller support)',
            modrinth: 'DOUdJVEm',
            file: 'controlify-4.1.0+mc26.4-universal.jar',
          },
          { name: 'Tree Harvester', modrinth: 'abooMhox', file: 'treeharvester-26.4.0-11.1.jar' },
        ],
      },
      {
        group: 'Libraries (needed by the mods above)',
        mods: [
          { name: 'Fabric API', modrinth: 'P7dR8mSH', file: 'fabric-api-0.169.3+26.4.jar' },
          { name: 'Cloth Config', modrinth: '9s6osm5g', file: 'cloth-config-fabric-26.4.162.jar' },
          {
            name: 'YetAnotherConfigLib (YACL)',
            modrinth: '1eAoo2KR',
            file: 'yet_another_config_lib_v3-3.9.12+26.4-fabric.jar',
          },
          {
            name: 'Forge Config API Port',
            modrinth: 'ohNO6lps',
            file: 'forgeconfigapiport-v26.4.2-mc26.4.x+fabric.jar',
          },
          { name: 'Collective', modrinth: 'e0M1UDsY', file: 'collective-26.4.0-8.96.jar' },
          { name: 'Placeholder API', modrinth: 'eXts2L7r', file: 'placeholder-api-3.3.0+26.4.jar' },
          { name: 'MezzConfig', modrinth: '7tEfOcA7', file: 'mezz_config-26.4-fabric-0.7.3.jar' },
        ],
      },
    ],
  },
  // The LegacyConsole repo has no instance files yet; fill this in when they
  // are pushed.
  consolerevamp: null,
}

export default modpacks
