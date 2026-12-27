import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import { checkSite } from './scripts/seo.mjs';

const site = 'https://www.yournigeriaguide.com';

export default defineConfig({
  site,
  integrations: [
    tailwind(),
    {
      name: 'seo',
      hooks: { 'astro:build:done': ({ dir }) => checkSite(dir, site) },
    },
  ],
  output: 'static',
});
