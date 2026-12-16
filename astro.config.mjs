// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://stefaniamak.github.io',
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [sitemap()],
});
