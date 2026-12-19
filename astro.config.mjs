// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://stefaniamak.github.io',
  trailingSlash: 'never',
  build: { format: 'file' },
  // /lab pages are local-only comparison pages (git-ignored), never in the sitemap.
  integrations: [sitemap({ filter: (page) => !page.includes('/lab/') && !page.includes('/one-sheet') })],
});
