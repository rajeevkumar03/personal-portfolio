import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// TODO: replace with the real production domain before deploying — domain
// only, e.g. https://<username>.github.io. See README before deploying to
// a GitHub Pages project repo (base-path handling mirrors the other site).
const SITE_URL = 'https://meetumalhotra.example.com';
const BASE_PATH = process.env.BASE_PATH || '/';

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  integrations: [sitemap()],
  build: {
    inlineStylesheets: 'auto',
  },
  compressHTML: true,
});
