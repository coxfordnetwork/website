module.exports = {
  docs: [
    // One category per server: the category opens the server's page, and its
    // modpacks sit underneath. Keep the order in step with src/data/servers.js.
    {
      type: 'category',
      label: 'CoxfordMC',
      link: { type: 'doc', id: 'servers/minecraft' },
      collapsed: false,
      items: ['modpacks/vanilla-plus-plus', 'modpacks/legacyconsole'],
    },
    // Step-by-step guides that apply across servers and modpacks.
    {
      type: 'category',
      label: 'Tutorials',
      collapsed: false,
      items: ['tutorials/install-a-modpack'],
    },
  ],
}
