import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

// Static checks of the build output, the deploy workflow and the owner's scripts. They read files
// only, so one engine is enough.
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'chromium', 'Static check.');
});

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');

test('the Pages upload keeps hidden folders, so .well-known/security.txt is published', () => {
  const workflow = readFileSync(join(ROOT, '.github/workflows/deploy.yml'), 'utf8');
  const lines = workflow.split('\n');
  const start = lines.findIndex((l) => l.includes('uses: actions/upload-pages-artifact@'));
  expect(start, 'the workflow uploads a Pages artifact').toBeGreaterThan(-1);
  // The step ends where the next step of the same list begins.
  const indent = lines[start].search(/\S/);
  const stepStart = lines.slice(0, start + 1).findLastIndex((l) => /^\s*- /.test(l));
  const stepIndent = lines[stepStart].search(/\S/);
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((l) => l.trim() !== '' && l.search(/\S/) <= stepIndent);
  const step = [lines[start], ...(end === -1 ? rest : rest.slice(0, end))].join('\n');
  expect(indent).toBeGreaterThan(0);
  expect(step).toMatch(/^\s+include-hidden-files:\s*true\s*$/m);
  expect(existsSync(join(DIST, '.well-known/security.txt')), 'security.txt is built').toBe(true);
});

/** Every X.html whose X/ folder also exists, relative to dist. */
function pagesWithFolders() {
  const found: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith('.html') && name !== 'index.html') {
        const folder = full.slice(0, -'.html'.length);
        if (existsSync(folder) && statSync(folder).isDirectory()) found.push(full.slice(DIST.length + 1));
      }
    }
  };
  walk(DIST);
  return found;
}

test('every page that shares its name with a folder has an identical folder index copy', () => {
  const pages = pagesWithFolders();
  // de, en-gb, tr and the listing pages with detail pages under them.
  expect(pages.length).toBeGreaterThanOrEqual(3 * 8);
  for (const page of pages) {
    const copy = join(DIST, page.slice(0, -'.html'.length), 'index.html');
    expect(existsSync(copy), `${page} has ${copy.slice(DIST.length + 1)}`).toBe(true);
    expect(readFileSync(copy).equals(readFileSync(join(DIST, page))), `${page} copy is byte-identical`).toBe(true);
  }
});

test('the folder copies stay out of sitemap.xml', () => {
  const xml = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  expect(locs.filter((l) => /\/index(\.html)?$|\.html$|\/$/.test(l))).toEqual([]);
});

test('the demo list counts exactly what the publish lock reports', () => {
  execFileSync('node', ['scripts/demo-report.mjs'], { cwd: ROOT });
  let lockOutput = '';
  try {
    execFileSync('node', ['scripts/check-publish.mjs'], { cwd: ROOT, stdio: 'pipe' });
  } catch (error: any) {
    lockOutput = String(error.stderr);
  }
  const lockCount = Number(/(\d+) sorun var/.exec(lockOutput)?.[1] ?? 0);
  const lockItems = lockOutput.split('\n').filter((l) => l.startsWith('- ')).length;
  const report = readFileSync(join(ROOT, 'DEMO-ICERIK-LISTESI.md'), 'utf8');
  const reportCount = Number(/Listede (\d+) madde var/.exec(report)?.[1] ?? -1);
  const reportItems = report.split('\n').filter((l) => /^- \[ \] /.test(l)).length;
  expect(lockCount, 'the lock finds demo content today').toBeGreaterThan(0);
  expect(lockItems).toBe(lockCount);
  expect(reportCount).toBe(lockCount);
  expect(reportItems).toBe(lockCount);
});

test('no built file name contains ".." (some proxies and CDNs reject it)', () => {
  const bad: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (name.includes('..')) bad.push(full.slice(DIST.length + 1));
      if (statSync(full).isDirectory()) walk(full);
    }
  };
  walk(DIST);
  expect(bad).toEqual([]);
});

test('the development report uses the decided status words, not the old ones', () => {
  const messages = (code: string) => JSON.parse(readFileSync(join(ROOT, `src/i18n/${code}.json`), 'utf8'));
  expect(['de-DE', 'en-GB', 'tr-TR'].map((c) => messages(c).report.ready)).toEqual(['Verfügbar', 'Available', 'Hazır']);
  const OLD: Record<string, RegExp> = { 'de-DE': /\bfertig\b/i, 'en-GB': /\b(Finished|Ready|ready)\b/, 'tr-TR': /\bBitti\b/ };
  for (const [code, pattern] of Object.entries(OLD)) {
    const text = readFileSync(join(ROOT, `src/content/resources/development-status/${code}.md`), 'utf8');
    expect(pattern.exec(text)?.[0] ?? '', `old status word in development-status/${code}.md`).toBe('');
  }
});

test('product texts do not claim the sign-in address is live (G-158 is planned)', () => {
  const root = join(ROOT, 'src/content/products');
  const hits: string[] = [];
  for (const product of readdirSync(root)) {
    for (const file of ['de-DE.md', 'en-GB.md', 'tr-TR.md']) {
      const text = readFileSync(join(root, product, file), 'utf8');
      for (const line of text.split('\n')) {
        if (/\{\{(LOGIN|API)_HOST\}\}/.test(line) && /läuft unter|\bruns at\b|adresinde çalışır\b/.test(line)) hits.push(`${product}/${file}`);
      }
    }
  }
  expect(hits).toEqual([]);
});

test('the site makes no claim that guideline addresses differ from the configured ones', () => {
  const root = join(ROOT, 'src/content');
  const hits: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith('.md')) {
        const text = readFileSync(full, 'utf8');
        if (/api\.login|ältere Adress|older address|adres örnekleri (eski|farklı)/i.test(text)) hits.push(full.slice(root.length + 1));
      }
    }
  };
  walk(root);
  expect(hits).toEqual([]);
});
