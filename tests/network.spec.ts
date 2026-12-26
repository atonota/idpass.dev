import { gzipSync } from 'node:zlib';
import { expect, test, type Page } from '@playwright/test';
import { pathOf, ready, routeOf } from './helpers';

// First-view budgets in gzip bytes (zlib default level). The moving logo is counted on its own line.
// Photos are counted in transferred bytes (gzip does not apply): at most 200 KB in the first view of a
// phone (320 and 390 px), 400 KB at 1366 px, and no single image file above 250 KB (owner's rule,
// DEMO-ICERIK.md section 6). The browser runs at device pixel ratio 1, as in every project here.
const KB = 1024;
// Fonts 100 KB (was 90 KB until 26 Dec 2026): the real company name, AtonotA Arge Teknolojileri A.Ş., sits in
// the footer of every page, so every language now needs the latin-ext file of Outfit (14.5 KB) too.
const BUDGET = { js: 10 * KB, css: 30 * KB, font: 100 * KB, html: 40 * KB, logo: 21 * KB };
const IMAGE_BUDGET = (width: number) => (width < 768 ? 200 : 400) * KB;
const IMAGE_FILE_MAX = 250 * KB;
const META_BUDGET = 16 * KB;

function kindOf(url: string, type: string) {
  const path = new URL(url).pathname;
  if (path.endsWith('idp-pass-logo.svg')) return 'logo';
  // The web app manifest and the brand icons it names (a browser may fetch them for the tab or install).
  if (path.endsWith('.webmanifest') || type === 'manifest' || /\/brand\/[^/]+\.png$/.test(path)) return 'meta';
  if (type === 'document') return 'html';
  if (path.endsWith('.js') || type === 'script') return 'js';
  if (path.endsWith('.css') || type === 'stylesheet') return 'css';
  if (/\.(woff2?|ttf|otf)$/.test(path) || type === 'font') return 'font';
  if (/\.(avif|webp|jpe?g|png)$/.test(path) || type === 'image') return 'image';
  return 'other';
}

async function measure(page: Page, path: string, isHome: boolean) {
  const rows: Array<{ url: string; kind: string; gzip: number; bytes: number }> = [];
  const failed: string[] = [];
  const hosts = new Set<string>();
  const pending: Promise<void>[] = [];
  page.on('request', (request) => hosts.add(new URL(request.url()).host));
  page.on('requestfailed', (request) => failed.push(`${request.url()} ${request.failure()?.errorText ?? ''}`));
  page.on('response', (response) => {
    if (response.status() >= 400) failed.push(`${response.url()} HTTP ${response.status()}`);
    pending.push(
      response
        .body()
        .then((body) => {
          rows.push({ url: response.url(), kind: kindOf(response.url(), response.request().resourceType()), gzip: gzipSync(body).length, bytes: body.length });
        })
        .catch(() => undefined),
    );
  });
  await page.goto(path);
  await ready(page);
  if (isHome) await expect(page.locator('.logo-toggle')).toHaveAttribute('data-ready', 'true');
  await expect(page.locator('header [data-logo-mark]')).toHaveAttribute('data-state', /^(playing|rest)$/);
  await page.waitForLoadState('networkidle');
  await Promise.all(pending);
  const total = (kind: string) => rows.filter((r) => r.kind === kind).reduce((sum, r) => sum + r.gzip, 0);
  const images = rows.filter((r) => r.kind === 'image');
  return {
    rows,
    failed,
    hosts,
    images,
    totals: { html: total('html'), js: total('js'), css: total('css'), font: total('font'), logo: rows.find((r) => r.kind === 'logo')?.gzip ?? 0, meta: total('meta'), other: total('other'), image: images.reduce((sum, r) => sum + r.bytes, 0) },
  };
}

const CASES = [
  { key: 'page:home', locale: 'de-DE' },
  { key: 'product:idp-pass', locale: 'de-DE' },
  { key: 'resource:connect-oidc', locale: 'en-GB' },
  { key: 'page:contact', locale: 'tr-TR' },
  // Pages with many photos: a listing with photo cards, portraits and a customer story.
  { key: 'page:products', locale: 'de-DE' },
  { key: 'page:company', locale: 'en-GB' },
  { key: 'customer_story:nordlicht-logistik', locale: 'de-DE' },
  { key: 'page:careers', locale: 'tr-TR' },
  // A fact sheet with tables and many source links.
  { key: 'resource:facts-comparison', locale: 'tr-TR' },
  // Sample content (the customer story) is not built (26 Dec 2026); a published record takes its place.
].filter((c) => routeOf(c.key, c.locale));

test.describe('first-view network budget', () => {
  for (const width of [320, 390, 1366]) {
    for (const c of CASES) {
      test(`${c.key} ${c.locale} at ${width} stays first-party and within budget`, async ({ page, baseURL }, info) => {
        await page.setViewportSize({ width, height: 800 });
        const result = await measure(page, pathOf(c.key, c.locale), c.key === 'page:home');
        expect([...result.hosts], 'third-party hosts').toEqual([new URL(baseURL!).host]);
        expect(result.failed, 'failed requests').toEqual([]);
        for (const row of result.rows.filter((r) => r.kind === 'font')) expect(new URL(row.url).pathname, 'latin and latin-ext only').toMatch(/(latin|latin-ext)-/);
        // Every page shows the official logo (RENK-IDPASS.md section 4). The picture and its live copies
        // share one address; the file is counted once.
        const logo = new Set(result.rows.filter((r) => r.kind === 'logo').map((r) => r.url));
        expect(logo.size, 'the official logo file, one address').toBe(1);
        const t = result.totals;
        const line = `${info.project.name} ${width} ${c.key} ${c.locale}: html ${t.html} js ${t.js} css ${t.css} font ${t.font} logo ${t.logo} meta ${t.meta} other ${t.other} (gzip bytes); images ${result.images.length} files ${t.image} bytes`;
        console.log(line);
        info.annotations.push({ type: 'network', description: line });
        expect(t.js, 'JS gzip').toBeLessThanOrEqual(BUDGET.js);
        expect(t.css, 'CSS gzip').toBeLessThanOrEqual(BUDGET.css);
        expect(t.font, 'font bytes').toBeLessThanOrEqual(BUDGET.font);
        expect(t.html, 'HTML gzip').toBeLessThanOrEqual(BUDGET.html);
        expect(t.logo, 'logo gzip').toBeLessThanOrEqual(BUDGET.logo);
        expect(t.meta, 'manifest and icons gzip').toBeLessThanOrEqual(META_BUDGET);
        expect(t.other, 'no other resource types').toBe(0);
        expect(t.image, `photo bytes in the first view at ${width}`).toBeLessThanOrEqual(IMAGE_BUDGET(width));
        for (const row of result.images) {
          expect(row.bytes, `${new URL(row.url).pathname} is at most 250 KB`).toBeLessThanOrEqual(IMAGE_FILE_MAX);
          expect(new URL(row.url).pathname, 'photos come from the build output').toMatch(/\/_astro\/[^/]+\.(avif|webp|jpe?g)$/);
        }
        // Inner pages with a page-head photo load it in the first view; the home page shows the logo there.
        // Fact sheets have no photo: they are text and tables only.
        if (c.key !== 'page:home' && c.key !== 'page:contact' && c.key !== 'resource:connect-oidc' && !c.key.startsWith('resource:facts-')) {
          expect(result.images.length, 'the page-head photo loads in the first view').toBeGreaterThan(0);
        }
      });
    }
  }
});
