// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Production domain — used for canonical URLs, OpenGraph and the sitemap.
  site: 'https://nyeinyadanarsoe.com',

  // Clean URLs without trailing slash: /services, /services/seo
  trailingSlash: 'never',
  build: {
    format: 'file', // emits /services.html → served as /services on Netlify, Vercel, Cloudflare Pages
    inlineStylesheets: 'auto',
  },

  compressHTML: true,

  integrations: [
    sitemap({
      changefreq: 'monthly',
      priority: 0.7,
      lastmod: new Date(),
      filter: (page) => !page.includes('/404'),
      serialize(item) {
        // Home page gets highest priority, service pages next.
        const path = new URL(item.url).pathname;
        if (path === '/' || path === '') item.priority = 1.0;
        else if (path.startsWith('/services')) item.priority = 0.9;
        return item;
      },
    }),
  ],

  // Tailwind CSS v4 via its official Vite plugin
  // (replaces the deprecated @astrojs/tailwind integration, which does not support Astro 6+).
  vite: {
    plugins: [tailwindcss()],
  },
});
