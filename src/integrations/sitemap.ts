// sitemap.xml and sitemap.txt from the real build (owner's decision, 1 Dec 2026). After the build this
// integration walks dist and keeps only pages that exist, are full HTML documents, carry a canonical that
// points to themselves and are not the root redirect, a 404 or the thank-you page (those have no
// self-referencing canonical). Each entry gets lastmod from the page's DCTERMS.modified (the record's date
// or the content check date), its hreflang alternates and its share photo as image:image. A published
// page of the registry that is missing from dist stops the build with a clear message.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { AstroIntegration } from 'astro';
import { readRecords } from '../../scripts/lib/records.mjs';
import { absoluteOf, buildRoutes } from '../lib/routes.mjs';

type Entry = { loc: string; lastmod: string; alternates: Array<{ hreflang: string; href: string }>; image: string | null };

const attr = (tag: string, name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Every .html file under dir. */
function htmlFiles(dir: string, out: string[] = []) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) htmlFiles(full, out);
    else if (name.endsWith('.html')) out.push(full);
  }
  return out;
}

/** The address a static host serves for a built file (X.html is served as X, without a slash). */
function addressOf(root: string, file: string, siteRoot: string) {
  const rel = relative(root, file).split('\\').join('/');
  const path = rel === 'index.html' ? '' : rel.endsWith('/index.html') ? `${rel.slice(0, -'index.html'.length)}` : rel.slice(0, -'.html'.length);
  return `${siteRoot}${path}`;
}

/** Sitemap entries of a built site, in a stable order. */
export function collectEntries(root: string, siteRoot: string): Entry[] {
  const entries: Entry[] = [];
  for (const file of htmlFiles(root)) {
    const html = readFileSync(file, 'utf8');
    if (!/^<!doctype html>/i.test(html.trimStart()) || !/<\/html>\s*$/i.test(html)) continue;
    const canonical = /<link rel="canonical" href="([^"]+)"/.exec(html)?.[1];
    const address = addressOf(root, file, siteRoot);
    if (!canonical || decode(canonical) !== address) continue;
    const lastmod = /<meta name="DCTERMS\.modified" content="(\d{4}-\d{2}-\d{2})"/.exec(html)?.[1];
    if (!lastmod) throw new Error(`sitemap: ${relative(root, file)} has no DCTERMS.modified date`);
    const alternates = [...html.matchAll(/<link rel="alternate" hreflang="[^"]+" href="[^"]+"\s*\/?>/g)].map((m) => ({
      hreflang: attr(m[0], 'hreflang')!,
      href: decode(attr(m[0], 'href')!),
    }));
    const image = /<meta property="og:image" content="([^"]+)"/.exec(html)?.[1];
    // The branded default share image is no photo of the page.
    entries.push({ loc: address, lastmod, alternates, image: image && !image.endsWith('/brand/og-default.png') ? decode(image) : null });
  }
  return entries.sort((a, b) => a.loc.localeCompare(b.loc));
}

export function sitemapXml(entries: Entry[]) {
  const urls = entries.map((e) =>
    [
      '  <url>',
      `    <loc>${escape(e.loc)}</loc>`,
      `    <lastmod>${e.lastmod}</lastmod>`,
      ...e.alternates.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${escape(a.href)}"/>`),
      ...(e.image ? [`    <image:image><image:loc>${escape(e.image)}</image:loc></image:image>`] : []),
      '  </url>',
    ].join('\n'),
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

/** Stops the build when the registry and the built pages disagree. */
export function checkAgainstRegistry(expected: string[], entries: Entry[]) {
  const found = new Set(entries.map((e) => e.loc));
  const missing = expected.filter((loc) => !found.has(loc));
  if (missing.length) throw new Error(`sitemap: ${missing.length} published page(s) missing from the build or without a self canonical: ${missing.slice(0, 10).join(', ')}`);
  const extra = entries.filter((e) => !expected.includes(e.loc)).map((e) => e.loc);
  if (extra.length) throw new Error(`sitemap: page(s) in the build that the registry does not publish: ${extra.slice(0, 10).join(', ')}`);
}

export function sitemapIntegration(): AstroIntegration {
  return {
    name: 'verified-sitemap',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const siteRoot = absoluteOf('');
        const entries = collectEntries(root, siteRoot.endsWith('/') ? siteRoot : `${siteRoot}/`);
        // Every published, indexable page of the registry must be in the build.
        const expected = buildRoutes(readRecords())
          .filter((r: any) => r.key !== 'page:thank_you')
          .map((r: any) => absoluteOf(r.path));
        checkAgainstRegistry(expected, entries);
        writeFileSync(join(root, 'sitemap.xml'), sitemapXml(entries));
        writeFileSync(join(root, 'sitemap.txt'), `${entries.map((e) => e.loc).join('\n')}\n`);
        if (!existsSync(join(root, 'sitemap.xml'))) throw new Error('sitemap: writing failed');
        logger.info(`sitemap.xml and sitemap.txt: ${entries.length} pages`);
      },
    },
  };
}
