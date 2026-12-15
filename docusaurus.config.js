// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// See: https://docusaurus.io/docs/api/docusaurus-config
import { themes as prismThemes } from 'prism-react-renderer'

/** @type {import('@docusaurus/types').Config} */
const config = {
  future: {
    v4: true,
  },
  title: 'coxford.net',
  tagline: '',
  favicon: '/img/logos/goat.png',

  url: 'https://coxford.net',
  baseUrl: '/',

  organizationName: 'coxfordnetwork',
  projectName: 'website',

  onBrokenLinks: 'throw',
  trailingSlash: true,

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  // small site-wide behaviours (the goat flips when you click it)
  clientModules: ['./src/clientModules/goatFlip.js'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
        },
        // posts written in uPanel's CMS (blog/<date>-<slug>.md), shown at /posts/
        blog: {
          path: 'blog',
          routeBasePath: 'posts',
          blogTitle: 'Posts',
          blogSidebarTitle: 'Recent posts',
          onUntruncatedBlogPosts: 'ignore',
        },
        theme: {
          customCss: './src/styles/custom.css',
        },
      }),
    ],
  ],

  /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
  themeConfig: {
    colorMode: {
      // Two-state light/dark toggle. `respectPrefersColorScheme: true` turns
      // the button into a confusing three-way system/light/dark cycle.
      defaultMode: 'dark',
      respectPrefersColorScheme: false,
    },
    navbar: {
      hideOnScroll: true,
      title: 'coxford.net',
      logo: {
        alt: 'coxford.net goat',
        src: 'img/logos/goat.png',
      },
      // Search, then a GitHub icon just before the theme toggle. The docs are
      // reached from the homepage cards and by searching.
      items: [
        { to: '/posts/', label: 'Posts', position: 'left' },
        { type: 'search', position: 'right' },
        {
          href: 'https://github.com/coxfordnetwork',
          position: 'right',
          className: 'header-github-link',
          'aria-label': 'GitHub',
          title: 'GitHub',
        },
      ],
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['bash'],
    },
  },

  plugins: ['./docusaurus-tailwind-v3'],

  // Offline full-text search over the docs: the index is built into the site
  // at build time, so there's no third-party service. It only works in a
  // production build (`pnpm build && pnpm serve`), not `pnpm start`.
  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        hashed: true,
        indexBlog: true,
        blogRouteBasePath: '/posts',
        indexPages: true,
        docsRouteBasePath: '/docs',
        highlightSearchTermsOnTargetPage: false,
        searchBarShortcutHint: true,
      }),
    ],
  ],
}

export default config
