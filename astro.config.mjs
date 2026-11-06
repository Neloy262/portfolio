// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Production URL (Cloudflare Pages), used for canonical and Open Graph URLs.
  site: 'https://neloysarwar.pages.dev',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
