import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://athomelabs.eu',
  trailingSlash: 'always',
  vite: {
    // Preview switch for unreleased languages, see src/config/locales.ts. Off unless SHOW_UNRELEASED=1.
    define: { __SHOW_UNRELEASED__: JSON.stringify(process.env.SHOW_UNRELEASED === '1') },
  },
  build: {
    format: 'directory',
  },
  integrations: [
    mdx(),
    sitemap({
      filter: (page) => !page.includes('/breakup-reset') && !page.includes('/by-heart/404') && !page.includes('/by-heart/confirm'),
    }),
  ],
});
