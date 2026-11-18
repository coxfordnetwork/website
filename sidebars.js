module.exports = {
  docs: [
    // The overview: what coxford.net is, every server, and the important links.
    { type: 'doc', id: 'index', label: 'coxford.net' },
    // One category per server: the category opens the server's page, and its
    // modpacks sit underneath. Keep the order in step with src/data/servers.js.
    {
      type: 'category',
      label: 'CoxfordMC',
      link: { type: 'doc', id: 'servers/minecraft' },
      collapsed: false,
      items: ['modpacks/vanilla-plus-plus', 'modpacks/legacyconsole'],
    },
  ],
}
