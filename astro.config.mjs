import { copyFile, readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import { SITE_BASE, SITE_URL } from './src/site.config.mjs';
import bulunabilirlik from 'bulunabilirlik';
import findability from './bulunabilirlik.config.mjs';
import denyGuard from './src/integrations/deny-guard.mjs';

// Addresses never end in a slash (owner's information architecture): every page is built as a file
// (de/produkte.html) and GitHub Pages serves it at /de/produkte. After the build the bulunabilirlik
// package writes sitemap.xml, sitemap.txt, robots.txt, ai.txt, llms.txt, llms-full.txt and the Markdown
// twins from the real dist (settings: bulunabilirlik.config.mjs).
// A page X.html can share its name with a folder X/ (de.html and de/, products.html and products/).
// Whether a static host serves X.html or redirects to X/ is not guaranteed, so X/index.html is written
// as a byte-identical copy (same canonical address, without a trailing slash). The sitemap never lists
// these copies.
const folderIndexCopies = {
  name: 'folder-index-copies',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      const root = fileURLToPath(dir);
      let count = 0;
      const walk = async (folder) => {
        for (const name of await readdir(folder)) {
          const full = join(folder, name);
          if ((await stat(full)).isDirectory()) await walk(full);
          else if (name.endsWith('.html') && name !== 'index.html') {
            const twin = full.slice(0, -'.html'.length);
            const isFolder = await stat(twin).then((s) => s.isDirectory(), () => false);
            if (isFolder) {
              await copyFile(full, join(twin, 'index.html'));
              count += 1;
            }
          }
        }
      };
      await walk(root);
      logger.info(`${count} folder index copies written`);
    },
  },
};

// Built asset names never contain "..": the catch-all page [...route].astro would otherwise give its
// stylesheet a name such as "_..5aP-tOmt.css", which some proxies and CDNs reject.
const safeName = (name) =>
  String(name || 'asset')
    .replace(/\.[^./]+$/, '')
    .replace(/[^A-Za-z0-9_-]+/g, '-')
    .replace(/^[-_]+|[-_]+$/g, '') || 'asset';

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
  // Order matters: the package reads the finished pages and their folder copies; the white label guard
  // then scans every file, the generated ones included.
  integrations: [folderIndexCopies, bulunabilirlik(findability), denyGuard()],
  // Code blocks keep the site's tokens; no inline colours from a highlighter.
  markdown: { syntaxHighlight: false },
  vite: {
    build: {
      rollupOptions: {
        output: {
          assetFileNames: (info) => `_astro/${safeName(info.names?.[0] ?? info.name)}.[hash][extname]`,
        },
      },
    },
  },
});
