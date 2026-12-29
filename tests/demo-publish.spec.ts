import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { expect, test } from '@playwright/test';
import { readRecords } from '../scripts/lib/records.mjs';
import { LOCALES } from '../src/i18n/locales.mjs';
import { COMPANY } from '../src/site.config.mjs';
import { buildRoutes, hrefOf } from '../src/lib/routes.mjs';

// Owner's decision of 26 Dec 2026: the public site carries only real data. Search engines and AI
// crawlers read the build, so sample content must not reach it. The checks read the demo marks from
// the records themselves (record.json and the Markdown files), never from a fixed list:
// - a record marked demo_whole is invented as a whole: no page, address, title or slug in the build;
// - a list item marked demo inside a kept record (a person, a quote, a figure) is left out;
// - a passage between <!-- demo --> and <!-- /demo --> in a kept body is left out.
// They read files only, so one engine is enough.
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'chromium', 'Static check.');
});

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
const RAW = readRecords();
// Addresses as they are without the production filter: what the demo records would get.
const ALL_ROUTES = buildRoutes(RAW, { showDemo: true });
const HIDDEN = RAW.filter((r: any) => r.demo_whole === true);

const decode = (s: string) =>
  s
    .replace(/&#(\d+);/g, (_a, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_a, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
/** Typographic quotes and dashes (the Markdown renderer makes them) compare as plain ones. */
const plainPunctuation = (s: string) => s.replace(/[‘’‚]/g, "'").replace(/[“”„]/g, '"').replace(/[–—]/g, '-');
/** Visible and machine-readable text of a built file, without tags, with entities decoded. */
const textOf = (s: string) => plainPunctuation(decode(s.replace(/<[^>]+>/g, ' '))).replace(/\s+/g, ' ');

/** Every text file of the build that a crawler or a language model reads. */
function builtFiles() {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) {
        if (name !== '_astro') walk(full);
      } else if (/\.(html|xml|txt|md|json|webmanifest|rss)$/.test(name)) out.push(full);
    }
  };
  walk(DIST);
  return out.map((file) => {
    const raw = readFileSync(file, 'utf8');
    return { file: relative(DIST, file), raw, text: textOf(raw) };
  });
}

const FILES = builtFiles();
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

test('the demo marks name records to hide, so this check is not empty', () => {
  expect(HIDDEN.length, 'records marked demo_whole').toBeGreaterThan(0);
  // A hidden record is always a demo record: the mark only narrows demo: true.
  for (const r of HIDDEN) expect((r as any).demo, `${r.type} ${r.id} is marked demo`).toBe(true);
  expect(FILES.some((f) => f.file === 'sitemap.xml'), 'the build has a sitemap').toBe(true);
  expect(FILES.some((f) => f.file === 'llms.txt'), 'the build has llms.txt').toBe(true);
});

test('no built file names the address, slug or title of a record that is invented as a whole', () => {
  const found: string[] = [];
  for (const record of HIDDEN) {
    for (const route of ALL_ROUTES.filter((r: any) => r.recordId === record.id && r.type === record.type)) {
      const href = hrefOf(route.path);
      // The address in links, canonicals, alternates, sitemaps and llms files (relative or absolute).
      const address = new RegExp(`${escapeRe(href)}(?=["'?#)\\s<]|\\.html|$)`, 'm');
      const tr = (record as any).t[route.locale];
      const slug = record.type === 'page' ? null : tr.slug;
      for (const f of FILES) {
        if (address.test(f.raw)) found.push(`${f.file}: address ${href}`);
        if (slug && new RegExp(`/${escapeRe(slug)}(?=["'?#)\\s<./]|$)`, 'm').test(f.raw)) found.push(`${f.file}: slug ${slug}`);
        // Page titles are short common words (for example "Partners"); detail titles are unique.
        if (record.type !== 'page' && f.text.includes(textOf(tr.title))) found.push(`${f.file}: title "${tr.title}"`);
      }
    }
  }
  expect([...new Set(found)].slice(0, 40), `${found.length} findings`).toEqual([]);
});

/** Names of people and companies in list items marked demo (team, quotes, logos). */
function demoNames() {
  const names = new Set<string>();
  const walk = (value: any, depth: number) => {
    if (Array.isArray(value)) value.forEach((v) => walk(v, depth + 1));
    else if (value && typeof value === 'object') {
      if (depth > 0 && value.demo === true) for (const key of ['name', 'company']) if (typeof value[key] === 'string') names.add(value[key]);
      Object.values(value).forEach((v) => walk(v, depth + 1));
    }
  };
  for (const r of RAW) walk(r, 0);
  return [...names];
}

test('no built file shows a person or company from a list item marked demo', () => {
  const names = demoNames();
  expect(names.length).toBeGreaterThan(0);
  const found: string[] = [];
  for (const name of names) for (const f of FILES) if (f.text.includes(name)) found.push(`${f.file}: ${name}`);
  expect(found.slice(0, 40), `${found.length} findings`).toEqual([]);
});

const MARKED = /<!--\s*demo\s*-->([\s\S]*?)<!--\s*\/\s*demo\s*-->/gi;

/** Plain sentences of a Markdown passage: one per sentence, headings and list items on their own. */
const sentencesOf = (markdown: string) =>
  markdown
    .replace(/<[^>]+>/g, '\n')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\*\*|__|`/g, '')
    .replace(/(^|[\s(])[*_]([^*_\n]+)[*_]/g, '$1$2')
    .split('\n')
    .map((line) => line.replace(/^\s*(#+|-|\d+\.)\s+/, '').trim())
    .flatMap((line) => line.split(/(?<=[.!?])\s+/))
    .map((s) => plainPunctuation(s).replace(/\s+/g, ' ').trim());

/** Plain sentences of the passages a body marks as demo, per locale. */
function demoSentences() {
  const out: Array<{ record: string; locale: string; sentence: string }> = [];
  // A sentence the content also states outside a marked passage (in a body or in record.json) is a
  // real statement, for example where platform data is kept, so it is not a demo sentence.
  const unmarked = (code: string) =>
    plainPunctuation(RAW.map((r: any) => `${r.bodies[code].replace(MARKED, '')}\n${readFileSync(r.recordFile, 'utf8')}`).join('\n'));
  for (const { code } of LOCALES) {
    const real = unmarked(code);
    for (const r of RAW as any[]) {
      for (const m of r.bodies[code].matchAll(MARKED)) {
        for (const s of sentencesOf(m[1])) {
          // Sentences with placeholders are filled at build time; short ones may repeat elsewhere.
          if (s.length >= 30 && !s.includes('{{') && !real.includes(s)) out.push({ record: `${r.type}:${r.id}`, locale: code, sentence: s });
        }
      }
    }
  }
  return out;
}

test('no built file carries a sentence from a passage marked demo', () => {
  const sentences = demoSentences();
  expect(sentences.length, 'marked passages').toBeGreaterThan(0);
  const found: string[] = [];
  for (const { record, locale, sentence } of sentences) for (const f of FILES) if (f.text.includes(sentence)) found.push(`${f.file}: ${record} ${locale} "${sentence.slice(0, 60)}"`);
  expect(found.slice(0, 40), `${found.length} findings`).toEqual([]);
});

test('stripping leaves no demo mark, no raw Markdown link and no unresolved record link behind', () => {
  const found: string[] = [];
  for (const f of FILES.filter((x) => x.file.endsWith('.html'))) {
    if (/<!--\s*\/?\s*demo\s*-->/i.test(f.raw)) found.push(`${f.file}: demo mark`);
    if (/\]\((page|product|service|solution|customer_story|resource|job|ext):/.test(f.raw)) found.push(`${f.file}: Markdown link`);
    if (/href="(page|product|service|solution|customer_story|resource|job|ext):/.test(f.raw)) found.push(`${f.file}: record link`);
    if (/<a\b[^>]*data-demo-link/.test(f.raw)) found.push(`${f.file}: unwrapped link left`);
  }
  expect(found.slice(0, 40), `${found.length} findings`).toEqual([]);
});

// The legal pages name the controller. The name comes from COMPANY, never from the German sample company.
test('no built file names the sample company, and the privacy, cookie and legal notice pages name the real company', () => {
  const sample = /Musterfirma|Musterstra(ß|ss)e|Musterstadt|datenschutz@example\.com/i;
  expect(FILES.filter((f) => sample.test(f.text) || sample.test(f.raw)).map((f) => f.file)).toEqual([]);
  for (const id of ['privacy', 'cookies', 'impressum']) {
    const routes = ALL_ROUTES.filter((r: any) => r.type === 'page' && r.recordId === id);
    expect(routes.map((r: any) => r.locale).sort(), `${id} is published in every language`).toEqual(LOCALES.map((l) => l.code).sort());
    for (const route of routes) {
      const file = FILES.find((f) => f.file === `${route.path.replace(/^\//, '')}.html`);
      expect(file, route.path).toBeTruthy();
      const main = textOf(file!.raw.match(/<main[\s\S]*?<\/main>/)?.[0] ?? '');
      expect(main, `${route.path}: company name`).toContain(plainPunctuation(COMPANY.legal_company_name));
      expect(main, `${route.path}: company address`).toContain(plainPunctuation(COMPANY.registered_address));
      expect(file!.raw, `${route.path}: support address`).toContain(`href="mailto:${COMPANY.support_email}"`);
    }
  }
});

// Measurement services load after consent (src/scripts/measurement.ts), so no page may deny them outright.
test('no built file claims that the site never uses cookies or analytics', () => {
  const denial = /Bu site çerez kullanmaz\.|Diese Website setzt keine Cookies und|This site sets no cookies and/;
  expect(FILES.filter((f) => denial.test(f.text)).map((f) => f.file)).toEqual([]);
});
