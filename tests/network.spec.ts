import { gzipSync } from 'node:zlib';
import { expect, test, type Page } from '@playwright/test';
import { pathOf, ready } from './helpers';

// First-view budgets in gzip bytes (zlib default level). The moving logo is counted on its own line.
const KB = 1024;
const BUDGET = { js: 10 * KB, css: 30 * KB, font: 90 * KB, html: 40 * KB, logo: 21 * KB };

function kindOf(url: string, type: string) {
  const path = new URL(url).pathname;
  if (path.endsWith('idp-pass-logo.svg')) return 'logo';
  if (type === 'document') return 'html';
  if (path.endsWith('.js') || type === 'script') return 'js';
  if (path.endsWith('.css') || type === 'stylesheet') return 'css';
  if (/\.(woff2?|ttf|otf)$/.test(path) || type === 'font') return 'font';
  return 'other';
}

async function measure(page: Page, path: string, isHome: boolean) {
  const rows: Array<{ url: string; kind: string; gzip: number }> = [];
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
          rows.push({ url: response.url(), kind: kindOf(response.url(), response.request().resourceType()), gzip: gzipSync(body).length });
        })
        .catch(() => undefined),
    );
  });
  await page.goto(path);
  await ready(page);
  if (isHome) await expect(page.locator('.logo-toggle')).toHaveAttribute('data-ready', 'true');
  await page.waitForLoadState('networkidle');
  await Promise.all(pending);
  const total = (kind: string) => rows.filter((r) => r.kind === kind).reduce((sum, r) => sum + r.gzip, 0);
  return { rows, failed, hosts, totals: { html: total('html'), js: total('js'), css: total('css'), font: total('font'), logo: total('logo'), other: total('other') } };
}

const CASES = [
  { key: 'page:home', locale: 'de-DE' },
  { key: 'product:idp-pass', locale: 'de-DE' },
  { key: 'resource:connect-oidc', locale: 'en-GB' },
  { key: 'page:contact', locale: 'tr-TR' },
];

test.describe('first-view network budget', () => {
  for (const width of [320, 1366]) {
    for (const c of CASES) {
      test(`${c.key} ${c.locale} at ${width} stays first-party and within budget`, async ({ page, baseURL }, info) => {
        await page.setViewportSize({ width, height: 800 });
        const result = await measure(page, pathOf(c.key, c.locale), c.key === 'page:home');
        expect([...result.hosts], 'third-party hosts').toEqual([new URL(baseURL!).host]);
        expect(result.failed, 'failed requests').toEqual([]);
        for (const row of result.rows.filter((r) => r.kind === 'font')) expect(new URL(row.url).pathname, 'latin and latin-ext only').toMatch(/(latin|latin-ext)-/);
        const logo = result.rows.filter((r) => r.kind === 'logo');
        expect(logo.length, 'the moving logo loads once, on home pages only').toBe(c.key === 'page:home' ? 1 : 0);
        const t = result.totals;
        const line = `${info.project.name} ${width} ${c.key} ${c.locale}: html ${t.html} js ${t.js} css ${t.css} font ${t.font} logo ${t.logo} other ${t.other} (gzip bytes)`;
        console.log(line);
        info.annotations.push({ type: 'network', description: line });
        expect(t.js, 'JS gzip').toBeLessThanOrEqual(BUDGET.js);
        expect(t.css, 'CSS gzip').toBeLessThanOrEqual(BUDGET.css);
        expect(t.font, 'font bytes').toBeLessThanOrEqual(BUDGET.font);
        expect(t.html, 'HTML gzip').toBeLessThanOrEqual(BUDGET.html);
        expect(t.logo, 'logo gzip').toBeLessThanOrEqual(BUDGET.logo);
        expect(t.other, 'no other resource types').toBe(0);
      });
    }
  }
});
