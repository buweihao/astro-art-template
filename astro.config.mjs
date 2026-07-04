import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://astro-art-template.weihaobu.cn',
  integrations: [sitemap()],
});
