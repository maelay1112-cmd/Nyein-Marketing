// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Used for canonical URLs, Open Graph, schema and the sitemap.
  site: 'https://nyeinyadanarsoe.com',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        // One canonical form: no trailing slash except the home page.
        const url = new URL(item.url);
        if (url.pathname !== '/') item.url = item.url.replace(/\/$/, '');
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
