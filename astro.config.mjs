import { defineConfig } from 'astro/config';
// Flat output (index.html, ru.html, uz.html, 404.html) with inlined CSS:
// served by Cloudflare static assets at /, /ru, /uz.
export default defineConfig({
  site: 'https://azics.uz',
  output: 'static',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
});
