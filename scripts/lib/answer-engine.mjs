// Answer-engine checks of the built site: structured data that matches the visible page, the full
// main content in the HTML (no JavaScript needed), page dates from a real source, and no sample
// content in the public files. Each function returns a list of plain problem messages; an empty list
// means the check passed. The CI gate (scripts/check-answer-engine.mjs) and the tests use them.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { validateJsonLd } from 'bulunabilirlik';

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', shy: '' };
export const decode = (s) =>
  String(s)
    .replace(/&#x([0-9a-f]+);/gi, (_a, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_a, d) => String.fromCodePoint(Number(d)))
    .replace(/&([a-z]+);/gi, (all, name) => ENTITIES[name.toLowerCase()] ?? all);
/** Text compared without case, spacing, typographic quotes, soft hyphens or a trailing ellipsis. */
export const norm = (s) =>
  decode(s)
    .replace(/[\u00ad\u200b]/g, '')
    .replace(/[“”„«»]/g, '"')
    .replace(/[‘’‚]/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/\s*…$/, '')
    .trim()
    .toLowerCase();

/** Every HTML file of the build, relative paths with "/". */
export function htmlFiles(dist) {
  const out = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith('.html')) out.push(relative(dist, full).split(sep).join('/'));
    }
  };
  walk(dist);
  return out.sort();
}

/** The main element's HTML, or null. */
export const mainOf = (html) => /<main\b[^>]*>([\s\S]*)<\/main>/.exec(html)?.[1] ?? null;

/** Visible text of an HTML fragment as a crawler without JavaScript reads it. */
export function textOf(html) {
  return decode(
    String(html)
      .replace(/<(script|style|template|noscript)\b[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<br\s*\/?>/gi, ' ')
      .replace(/<\/?(p|li|h[1-6]|td|th|dt|dd|div|section|summary|details|tr|table|ul|ol|figcaption|blockquote)\b[^>]*>/gi, ' ')
      .replace(/<[^>]+>/g, ''),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

/** Text of the whole <body> (header, main, footer), for values that may sit outside main. */
export const bodyTextOf = (html) => textOf(/<body\b[^>]*>([\s\S]*)<\/body>/.exec(html)?.[1] ?? html);

export function jsonLdBlocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => {
    try {
      return { data: JSON.parse(m[1]) };
    } catch (error) {
      return { error: error.message };
    }
  });
}

const typesOf = (node) => [].concat(node?.['@type'] ?? []);
/** Every typed node of a JSON-LD document, nested ones included. */
export function nodesOf(data) {
  const out = [];
  const walk = (v) => {
    if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') {
      if (v['@type']) out.push(v);
      Object.values(v).forEach(walk);
    }
  };
  walk(data);
  return out;
}

const PAGE_TYPES = new Set(['WebPage', 'AboutPage', 'ContactPage', 'CollectionPage', 'FAQPage']);
const isPage = (html) => !/http-equiv="refresh"/i.test(html) && /<main\b/.test(html);

/**
 * JSON-LD on every page: parses, passes the schema.org rules of the bulunabilirlik package, carries the
 * required fields of each type, and says only what the page shows.
 */
export function jsonLdProblems(dist, { company } = {}) {
  const problems = [];
  for (const file of htmlFiles(dist)) {
    const html = readFileSync(join(dist, file), 'utf8');
    if (!isPage(html)) continue;
    const blocks = jsonLdBlocks(html);
    // Pages that ask not to be indexed (404, thank you) need no structured data.
    if (!blocks.length && /<meta name="robots" content="[^"]*noindex/.test(html)) continue;
    if (!blocks.length) {
      problems.push(`${file}: no JSON-LD block`);
      continue;
    }
    const visible = norm(bodyTextOf(html));
    const shows = (value) => visible.includes(norm(value));
    const title = norm(/<title>([\s\S]*?)<\/title>/.exec(html)?.[1] ?? '');
    const h1 = norm(textOf(/<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(mainOf(html) ?? '')?.[1] ?? ''));
    const description = norm(/<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '');
    const times = new Set([...html.matchAll(/<time datetime="([^"]+)"/g)].map((m) => m[1]));
    for (const [b, block] of blocks.entries()) {
      if (block.error) {
        problems.push(`${file}: JSON-LD block ${b + 1} does not parse: ${block.error}`);
        continue;
      }
      for (const message of validateJsonLd(block.data)) problems.push(`${file}: ${message}`);
      for (const node of nodesOf(block.data)) {
        const types = typesOf(node);
        const need = (props) => {
          for (const p of props) if (node[p] === undefined || node[p] === '' || node[p] === null) problems.push(`${file}: ${types.join('/')} needs ${p}`);
        };
        if (types.some((t) => PAGE_TYPES.has(t))) {
          need(['name', 'url', 'inLanguage', 'dateModified']);
          if (node.name && norm(node.name) !== title) problems.push(`${file}: page name "${node.name}" differs from the <title>`);
          if (node.description && norm(node.description) !== description) problems.push(`${file}: page description differs from the meta description`);
        }
        if (types.includes('Organization')) {
          need(['name', 'url', 'logo', 'sameAs']);
          if (!shows(node.name)) problems.push(`${file}: Organization name "${node.name}" is not on the page`);
          if (company && node.legalName !== company) problems.push(`${file}: Organization legalName must be "${company}"`);
          if (node.legalName && !shows(node.legalName)) problems.push(`${file}: Organization legalName is not on the page`);
        }
        if (types.includes('SoftwareApplication')) {
          need(['name', 'description', 'applicationCategory', 'operatingSystem', 'url']);
          for (const o of [].concat(node.offers ?? [])) {
            if (!o.name || !shows(o.name)) problems.push(`${file}: offer "${o.name}" is not on the page`);
          }
        }
        if (types.includes('TechArticle') || types.includes('Article') || types.includes('NewsArticle')) {
          need(['headline', 'dateModified', 'author', 'publisher', 'inLanguage']);
          if (node.headline && !h1.startsWith(norm(node.headline))) problems.push(`${file}: headline "${node.headline}" differs from the h1`);
          if (node.dateModified && !times.has(node.dateModified)) problems.push(`${file}: dateModified ${node.dateModified} is not shown on the page`);
          if (node.datePublished && !times.has(node.datePublished)) problems.push(`${file}: datePublished ${node.datePublished} is not shown on the page`);
        }
        if (types.includes('HowTo')) {
          need(['name', 'step']);
          for (const s of [].concat(node.step ?? [])) if (!shows(s.text)) problems.push(`${file}: HowTo step "${String(s.text).slice(0, 60)}" is not on the page`);
        }
        if (types.includes('Question')) {
          if (!shows(node.name)) problems.push(`${file}: FAQ question "${String(node.name).slice(0, 60)}" is not on the page`);
          if (!shows(node.acceptedAnswer?.text ?? '')) problems.push(`${file}: FAQ answer to "${String(node.name).slice(0, 60)}" is not on the page`);
        }
        if (types.includes('BreadcrumbList')) {
          for (const item of [].concat(node.itemListElement ?? [])) if (!shows(item.name)) problems.push(`${file}: breadcrumb "${item.name}" is not on the page`);
        }
      }
    }
  }
  return problems;
}

/**
 * Main content without JavaScript: every page has one visible main with one h1, real text, and its
 * tables and FAQ answers in the HTML itself (not added later by a script, not hidden).
 */
export function noScriptProblems(dist, { minWords = 40 } = {}) {
  const problems = [];
  for (const file of htmlFiles(dist)) {
    const html = readFileSync(join(dist, file), 'utf8');
    if (!isPage(html)) continue;
    const main = mainOf(html);
    if (!main) {
      problems.push(`${file}: no <main>`);
      continue;
    }
    if (/<main\b[^>]*\bhidden\b/.test(html)) problems.push(`${file}: <main> is hidden`);
    const h1s = main.match(/<h1\b/g) ?? [];
    if (h1s.length !== 1) problems.push(`${file}: main has ${h1s.length} h1 elements`);
    const words = textOf(main).split(/\s+/).filter(Boolean).length;
    if (words < minWords) problems.push(`${file}: main has only ${words} words`);
    for (const m of main.matchAll(/<details\b[^>]*>\s*<summary\b[^>]*>([\s\S]*?)<\/summary>([\s\S]*?)<\/details>/g)) {
      if (textOf(m[2]).length < 2) problems.push(`${file}: the answer to "${textOf(m[1]).slice(0, 60)}" is empty in the HTML`);
    }
    for (const m of main.matchAll(/<table\b[^>]*>([\s\S]*?)<\/table>/g)) {
      if (!/<td\b/.test(m[1])) problems.push(`${file}: a table has no cells in the HTML`);
    }
    // The table list for phones is built by script from the table; the table itself must stay in the HTML.
    for (const json of jsonLdBlocks(html).filter((b) => b.data)) {
      for (const q of nodesOf(json.data).filter((n) => typesOf(n).includes('Question'))) {
        if (!norm(textOf(main)).includes(norm(q.acceptedAnswer?.text ?? ''))) problems.push(`${file}: the FAQ answer to "${String(q.name).slice(0, 60)}" is not in the main HTML`);
      }
    }
  }
  return problems;
}

/** Date of the newest commit of each file (git log -1 per file): an independent reading for the tests. */
export function gitDateOf(root, files) {
  const dates = files
    .map((f) => execFileSync('git', ['log', '-1', '--format=%cs', '--', f], { cwd: root, encoding: 'utf8' }).trim())
    .filter(Boolean)
    .sort();
  return dates.at(-1) ?? null;
}

/**
 * Page dates: the sitemap lastmod, the DCTERMS.modified tag and the JSON-LD dateModified of the page
 * agree, are plain dates (never a build timestamp) and equal the expected date of the page.
 * expected: Map of absolute URL to YYYY-MM-DD.
 */
export function dateProblems(dist, { siteRoot, expected }) {
  const problems = [];
  const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
  const entries = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]*)<\/lastmod>/g)].map((m) => ({ url: m[1], lastmod: m[2] }));
  if (!entries.length) problems.push('sitemap.xml lists no page with a lastmod');
  for (const { url, lastmod } of entries) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod)) problems.push(`${url}: lastmod "${lastmod}" is not a plain date`);
    const path = url.slice(siteRoot.length);
    const file = [`${path}.html`, `${path}/index.html`, path === '' ? 'index.html' : null].filter(Boolean).find((f) => existsSync(join(dist, f)));
    if (!file) {
      problems.push(`${url}: no built file`);
      continue;
    }
    const html = readFileSync(join(dist, file), 'utf8');
    const meta = /<meta name="DCTERMS\.modified" content="([^"]*)"/.exec(html)?.[1];
    const page = jsonLdBlocks(html)
      .filter((b) => b.data)
      .flatMap((b) => nodesOf(b.data))
      .find((n) => String(n['@id'] ?? '').endsWith('#webpage'));
    if (meta !== lastmod) problems.push(`${url}: DCTERMS.modified ${meta} differs from lastmod ${lastmod}`);
    if (page?.dateModified !== lastmod) problems.push(`${url}: JSON-LD dateModified ${page?.dateModified} differs from lastmod ${lastmod}`);
    const want = expected?.get(url);
    if (expected && want && want !== lastmod) problems.push(`${url}: lastmod ${lastmod}, but the content source says ${want}`);
  }
  return problems;
}

/**
 * Sample content in the public files. hidden: absolute URLs of sample-only pages. phrases: texts of
 * demo items and sections. None may appear in a page, the sitemap, llms.txt or llms-full.txt.
 */
export function sampleProblems(dist, { hidden = [], phrases = [] }) {
  const problems = [];
  const machine = ['sitemap.xml', 'sitemap.txt', 'llms.txt'].map((f) => [f, readFileSync(join(dist, f), 'utf8')]);
  for (const url of hidden) {
    for (const [name, text] of machine) if (text.includes(`${url}<`) || text.includes(`${url}\n`) || text.includes(`(${url})`)) problems.push(`${name} lists the sample page ${url}`);
  }
  const pages = htmlFiles(dist).map((f) => [f, readFileSync(join(dist, f), 'utf8')]);
  const hrefs = new Set(hidden.map((u) => new URL(u).pathname));
  for (const [file, html] of pages) {
    if (hrefs.has(`/${file.replace(/(\/index)?\.html$/, '')}`) && !/http-equiv="refresh"/.test(html)) problems.push(`${file}: a sample page was built`);
    for (const m of html.matchAll(/href="([^"#?]+)/g)) if (hrefs.has(m[1])) problems.push(`${file}: links to the sample page ${m[1]}`);
  }
  const texts = [...pages.map(([f, h]) => [f, norm(textOf(h))]), ['llms-full.txt', norm(readFileSync(join(dist, 'llms-full.txt'), 'utf8'))]];
  for (const phrase of phrases) {
    const p = norm(phrase);
    for (const [file, text] of texts) if (text.includes(p)) problems.push(`${file}: shows sample text "${phrase.slice(0, 60)}"`);
  }
  return problems;
}

/**
 * Leaf texts (at least 24 characters) found only in demo items and sections of the records. A text that
 * also appears in real content (a public record field, a published page body or a message file) is
 * not sample text, for example a shared section title. messages: the message files' texts.
 */
export function samplePhrases(records, { publicRecords: real = [], messages = [] } = {}) {
  const out = new Set();
  const leaves = (v) => {
    if (typeof v === 'string') {
      if (v.length >= 24 && !/^https?:|^[a-z0-9-]+$/.test(v)) out.add(v.replace(/\{\{[A-Z_]+\}\}/g, '').trim());
    } else if (Array.isArray(v)) v.forEach(leaves);
    else if (v && typeof v === 'object') Object.values(v).forEach(leaves);
  };
  const walk = (v, depth) => {
    if (Array.isArray(v)) v.forEach((x) => walk(x, depth + 1));
    else if (v && typeof v === 'object') {
      if (depth > 0 && v.demo === true) leaves(v);
      else Object.entries(v).forEach(([k, x]) => k !== 't' && k !== 'bodies' && walk(x, depth + 1));
    }
  };
  for (const r of records) walk(r, 0);
  const realText = [];
  const collect = (v, key) => {
    if (typeof v === 'string') realText.push(v);
    else if (Array.isArray(v)) v.forEach((x) => collect(x));
    else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => k !== 'demo_note' && collect(x, k));
  };
  for (const r of real) {
    const { t, bodies, files, dir, recordFile, ...shared } = r;
    collect(shared);
    for (const [code, tr] of Object.entries(t ?? {})) {
      if (tr.status !== 'published') continue;
      collect(tr);
      collect(bodies?.[code] ?? '');
    }
  }
  collect(messages);
  const haystack = norm(realText.join(' \n '));
  return [...out].filter((p) => p.length >= 24 && !haystack.includes(norm(p)));
}
