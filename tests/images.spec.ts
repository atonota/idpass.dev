import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { SOURCES, imageFiles, imageInfo, photoUses, readCredits, readPhotos } from '../scripts/lib/photos.mjs';
import { LOCALES } from '../src/i18n/locales.mjs';
import { RAW_RECORDS, RECORDS, ROUTES, SHOW_SAMPLE_CONTENT } from './helpers';

// Photographs (owner's decision, 1 Dec 2026): real stock photos from free sources, self-hosted,
// credited in GORSEL-KAYNAKLARI.md, listed in the demo list and delivered as AVIF, WebP and JPEG.
// These checks read files and the built HTML only, so one engine is enough.
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'chromium', 'Static check.');
});

const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');
const PHOTOS = readPhotos();
const FILES = imageFiles();
const byId = new Map(PHOTOS.map((p: any) => [p.id, p]));

test('the site holds a full set of photographs', () => {
  expect(PHOTOS.length, 'photos in src/data/photos.json').toBeGreaterThanOrEqual(40);
  expect(PHOTOS.length).toBeLessThanOrEqual(80);
  expect(PHOTOS.filter((p: any) => p.kind === 'portrait').length, 'portraits').toBeGreaterThanOrEqual(12);
});

test('every image file has a manifest entry and a credits entry, and every entry has its file', () => {
  const manifestFiles = PHOTOS.map((p: any) => p.file).sort();
  const credits = readCredits();
  const creditFiles = credits.map((c) => c.file).sort();
  expect(new Set(manifestFiles).size, 'no file listed twice').toBe(manifestFiles.length);
  expect(manifestFiles, 'manifest entries equal the files in src/assets/images').toEqual(FILES);
  expect(creditFiles, 'GORSEL-KAYNAKLARI.md sections equal the files in src/assets/images').toEqual(FILES);
  for (const c of credits) {
    for (const label of ['Kaynak sayfa', 'Fotoğrafçı', 'Lisans', 'İndirme tarihi', 'Kullanıldığı yer', 'Durum']) {
      expect(c.lines[label], `${c.file}: "${label}" line`).toBeTruthy();
    }
    const own = (PHOTOS as any[]).find((p) => p.file === c.file)?.source === 'Owner';
    if (!own) expect(c.lines['Kaynak sayfa'], c.file).toMatch(/^https:\/\//);
  }
});

test('every manifest entry names an allowed source, its author, licence, date and alt texts', () => {
  for (const p of PHOTOS as any[]) {
    const where = p.id;
    expect(p.id, where).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    expect(p.file, where).toBe(`src/assets/images/${p.id}.jpg`);
    const source = (SOURCES as any)[p.source];
    expect(source, `${where}: source ${p.source}`).toBeTruthy();
    if (source.hosts) {
      expect(source.hosts, `${where}: source page host`).toContain(new URL(p.source_url).host);
      if (Array.isArray(source.licence)) expect(source.licence, where).toContain(p.licence);
      else expect(p.licence, where).toBe(source.licence);
    }
    expect(String(p.author ?? '').trim().length, `${where}: author`).toBeGreaterThan(1);
    expect(p.downloaded, `${where}: download date`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(['scene', 'portrait'], `${where}: kind`).toContain(p.kind);
    expect(p.focus, `${where}: focal point`).toMatch(/^\d{1,3}% \d{1,3}%$/);
    for (const l of LOCALES) expect(String(p.alt?.[l.code] ?? '').trim().length, `${where}: ${l.code} alt text`).toBeGreaterThan(5);
    expect([true, undefined], `${where}: demo: true until the owner approves it, then no flag`).toContain(p.demo);
  }
});

test('portraits shown next to a name come from Unsplash only (Pexels forbids implied endorsement) or from the owner', () => {
  // Every person next to a portrait is sample content today: the public build shows no portrait at all.
  const portraitUses = photoUses(SHOW_SAMPLE_CONTENT ? RECORDS : RAW_RECORDS).filter((u) => /\.portrait$/.test(u.field));
  expect(portraitUses.length, 'portraits next to names').toBeGreaterThanOrEqual(12);
  if (!SHOW_SAMPLE_CONTENT) expect(photoUses(RECORDS).filter((u) => /\.portrait$/.test(u.field)), 'public portraits').toEqual([]);
  for (const u of portraitUses) {
    const p: any = byId.get(u.photo);
    expect(p?.kind, `${u.record} ${u.field}`).toBe('portrait');
    expect(['Unsplash', 'Owner'], `${u.record} ${u.field}`).toContain(p?.source);
  }
});

test('every image file is a real JPEG of at most 2400 px on the long side', () => {
  for (const file of FILES) {
    const info = imageInfo(readFileSync(join(ROOT, file)));
    expect(info.type, file).toBe('jpeg');
    expect(Math.max(info.width, info.height), `${file} long side`).toBeLessThanOrEqual(2400);
    expect(Math.min(info.width, info.height), `${file} short side`).toBeGreaterThanOrEqual(600);
  }
});

test('records use only known photos, and every photo is used', () => {
  // All records count, sample content included: a photo kept for a hidden sample page is still in use.
  const uses = photoUses(RAW_RECORDS);
  for (const u of uses) expect(byId.has(u.photo), `${u.record} ${u.field}: ${u.photo}`).toBe(true);
  const used = new Set(uses.map((u) => u.photo));
  expect(PHOTOS.filter((p: any) => !used.has(p.id)).map((p: any) => p.id), 'unused photos').toEqual([]);
});

test('the demo list names every photo until the owner approves it', () => {
  execFileSync('node', ['scripts/demo-report.mjs'], { cwd: ROOT });
  const demoPhotos = PHOTOS.filter((p: any) => p.demo === true).map((p: any) => p.file).sort();
  expect(demoPhotos.length).toBeGreaterThan(0);
  const report = readFileSync(join(ROOT, 'DEMO-ICERIK-LISTESI.md'), 'utf8');
  const listed = report.split('\n').filter((l) => l.startsWith('- [ ] Örnek görsel: ')).map((l) => /`([^`]+)`/.exec(l)![1]).sort();
  expect(listed).toEqual(demoPhotos);
});

/** Built HTML pages, without the folder copies (X/index.html next to X.html repeats a page). */
function builtPages() {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith('.html') && !(name === 'index.html' && existsSync(`${dir}.html`))) out.push(full);
    }
  };
  walk(DIST);
  return out;
}

/** An attribute's value; a bare attribute (Astro writes an empty alt as `alt`) is the empty string. */
const attr = (tag: string, name: string) => {
  const value = new RegExp(`\\s${name}="([^"]*)"`).exec(tag)?.[1];
  if (value !== undefined) return value;
  return new RegExp(`\\s${name}(?=[\\s/>])`).test(tag) ? '' : undefined;
};

test('every built img has width, height and alt; photos come as AVIF, WebP and JPEG from this site', () => {
  const problems: string[] = [];
  let pictures = 0;
  for (const file of builtPages()) {
    const html = readFileSync(file, 'utf8');
    const where = file.slice(DIST.length + 1);
    for (const tag of html.match(/<img\b[^>]*>/g) ?? []) {
      for (const name of ['width', 'height']) if (!/^\d+$/.test(attr(tag, name) ?? '')) problems.push(`${where}: img without ${name}: ${tag.slice(0, 90)}`);
      if (attr(tag, 'alt') === undefined) problems.push(`${where}: img without alt: ${tag.slice(0, 90)}`);
    }
    for (const pic of html.match(/<picture\b[\s\S]*?<\/picture>/g) ?? []) {
      pictures += 1;
      const types = [...pic.matchAll(/<source\b[^>]*type="([^"]+)"/g)].map((m) => m[1]);
      if (types.join(',') !== 'image/avif,image/webp') problems.push(`${where}: picture sources ${types.join(',')}`);
      const img = /<img\b[^>]*>/.exec(pic)?.[0] ?? '';
      if (!/\.jpe?g$/.test(attr(img, 'src') ?? '')) problems.push(`${where}: fallback is not a JPEG: ${attr(img, 'src')}`);
      for (const set of [...pic.matchAll(/srcset="([^"]+)"/g)].map((m) => m[1])) {
        const candidates = set.split(',').map((s) => s.trim());
        if (candidates.length < 2 || !candidates.every((c) => / \d+w$/.test(c))) problems.push(`${where}: srcset without width candidates: ${set.slice(0, 80)}`);
      }
      if (!/\ssizes="[^"]+"/.test(img)) problems.push(`${where}: img without sizes`);
    }
    // No image, srcset or style background from another host.
    for (const m of html.matchAll(/(?:src|srcset)="([^"]+)"/g)) {
      if (/(^|[\s,])(https?:)?\/\//.test(m[1])) problems.push(`${where}: outside image address ${m[1].slice(0, 80)}`);
    }
    if (/url\(\s*['"]?(https?:)?\/\//.test(html)) problems.push(`${where}: outside url() in a style`);
  }
  expect(problems.slice(0, 20)).toEqual([]);
  expect(pictures, 'pictures on the built pages').toBeGreaterThan(100);
});

test('only the first-view photo of a page loads early; every other image waits until it is near', () => {
  const problems: string[] = [];
  let early = 0;
  for (const file of builtPages()) {
    const html = readFileSync(file, 'utf8');
    const where = file.slice(DIST.length + 1);
    const imgs = (html.match(/<img\b[^>]*>/g) ?? []).filter((tag) => !/\bnoscript\b/.test(tag));
    const main = /<main\b[\s\S]*?<\/main>/.exec(html)?.[0] ?? '';
    const priority = imgs.filter((tag) => attr(tag, 'fetchpriority') === 'high');
    if (priority.length > 1) problems.push(`${where}: ${priority.length} images with fetchpriority=high`);
    for (const tag of imgs) {
      // The still logo inside <noscript> on the home page is not a photo.
      if ((attr(tag, 'src') ?? '').endsWith('.svg')) continue;
      if (attr(tag, 'fetchpriority') === 'high') {
        early += 1;
        if (attr(tag, 'loading') !== 'eager') problems.push(`${where}: priority image must load eagerly`);
        // It must be the first photo in the main content and sit in the page head.
        const firstImg = /<img\b[^>]*>/.exec(main.replace(/<noscript>[\s\S]*?<\/noscript>/g, ''))?.[0];
        if (firstImg !== tag) problems.push(`${where}: the priority image is not the first image in main`);
        if (!/<section class="page-head[^"]*"[\s\S]*?<\/section>/.exec(main)?.[0].includes(tag)) problems.push(`${where}: the priority image is not in the page head`);
      } else {
        if (attr(tag, 'loading') !== 'lazy') problems.push(`${where}: image without loading=lazy: ${tag.slice(0, 80)}`);
        if (attr(tag, 'decoding') !== 'async') problems.push(`${where}: image without decoding=async: ${tag.slice(0, 80)}`);
      }
    }
  }
  expect(problems.slice(0, 20)).toEqual([]);
  expect(early, 'pages with a first-view photo').toBeGreaterThan(50);
});

test('the home pages keep the moving logo as the first view and show photos further down', () => {
  for (const l of LOCALES) {
    const home = ROUTES.find((r) => r.key === 'page:home' && r.locale === l.code)!;
    const html = readFileSync(join(DIST, `${home.path}.html`), 'utf8');
    expect(html, l.code).toContain('class="hero-logo"');
    expect(html, l.code).not.toContain('fetchpriority="high"');
    // Without the sample quote portraits the home page shows three photos.
    expect((html.match(/<picture\b/g) ?? []).length, `${l.code} photos on the home page`).toBeGreaterThanOrEqual(SHOW_SAMPLE_CONTENT ? 5 : 3);
  }
});

test('photos with meaning carry the alt text of the page language; decorative photos carry an empty one', () => {
  const alts = new Map<string, Set<string>>();
  for (const p of PHOTOS as any[]) for (const l of LOCALES) {
    if (!alts.has(l.code)) alts.set(l.code, new Set());
    alts.get(l.code)!.add(p.alt[l.code]);
  }
  let meaningful = 0;
  for (const route of ROUTES) {
    const file = join(DIST, `${route.path}.html`);
    const html = readFileSync(file, 'utf8');
    for (const tag of html.match(/<img\b[^>]*>/g) ?? []) {
      if ((attr(tag, 'src') ?? '').endsWith('.svg')) continue;
      const alt = (attr(tag, 'alt') ?? '').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#39;/g, "'");
      if (alt === '') continue;
      meaningful += 1;
      expect(alts.get(route.locale)!.has(alt), `${route.path}: alt "${alt}" is not a ${route.locale} alt text from the manifest`).toBe(true);
    }
  }
  expect(meaningful).toBeGreaterThan(50);
});
