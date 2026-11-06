// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // TODO: set to your deployed URL (used for canonical / Open Graph URLs).
  // For GitHub Pages project sites also set `base: '/<repo-name>'`.
  site: 'https://example.com',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
