import { defineConfig } from 'astro/config';

// SITE / BASE_PATH are set by the GitHub Pages workflow; locally the site runs at /.
export default defineConfig({
  site: process.env.SITE ?? 'https://bondorenko.ge',
  base: process.env.BASE_PATH ?? '/',
});
