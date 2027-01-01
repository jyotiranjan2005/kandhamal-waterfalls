import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://kandhamal-waterfalls.pages.dev',
  integrations: [sitemap()],
});
