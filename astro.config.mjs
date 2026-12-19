// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://stefaniamak.github.io',
  trailingSlash: 'never',
  build: { format: 'file' },
  // /lab pages are local-only comparison pages (git-ignored), never in the sitemap.
  // Fonts are downloaded at build time and served from the site itself (Latin only, normal style),
  // instead of a render-blocking stylesheet from Google. Base.astro preloads the two the first
  // screen needs.
  fonts: [
    { provider: fontProviders.google(), name: 'Inter', cssVariable: '--font-inter', weights: [400, 500, 600, 700], styles: ['normal'], fallbacks: ['system-ui', 'sans-serif'] },
    { provider: fontProviders.google(), name: 'JetBrains Mono', cssVariable: '--font-mono', weights: [400, 500, 700], styles: ['normal'], fallbacks: ['ui-monospace', 'monospace'] },
    { provider: fontProviders.google(), name: 'Jacquarda Bastarda 9', cssVariable: '--font-black', weights: [400], styles: ['normal'], fallbacks: ['serif'] },
    { provider: fontProviders.google(), name: 'Roboto Slab', cssVariable: '--font-slab', weights: [400, 500], styles: ['normal'], fallbacks: ['Georgia', 'serif'] },
  ],
  integrations: [sitemap({ filter: (page) => !page.includes('/lab/') && !page.includes('/one-sheet') })],
});
