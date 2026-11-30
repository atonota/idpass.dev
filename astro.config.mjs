import { defineConfig } from 'astro/config';
import { SITE_BASE, SITE_URL } from './src/site.config.mjs';

// Addresses never end in a slash (owner's information architecture): every page is built as a file
// (de/produkte.html) and GitHub Pages serves it at /de/produkte. The sitemap is generated from the
// content records by src/pages/sitemap.xml.ts, not by an integration.
export default defineConfig({
  site: SITE_URL,
  base: SITE_BASE || '/',
  trailingSlash: 'never',
  build: { format: 'file' },
  outDir: process.env.ASTRO_OUT_DIR || './dist',
  compressHTML: true,
  // Pages are plain documents: no client router and no prefetching of other pages.
  prefetch: false,
  devToolbar: { enabled: false },
  // Code blocks keep the site's tokens; no inline colours from a highlighter.
  markdown: { syntaxHighlight: false },
});
