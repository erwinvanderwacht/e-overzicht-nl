import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://www.e-overzicht.nl',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
