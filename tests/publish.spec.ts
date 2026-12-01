import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import { LOCALES } from '../src/i18n/locales.mjs';
import { SITE_BASE, SITE_ROOT_URL, SITE_URL } from '../src/site.config.mjs';
import { ROUTES, SAMPLE_KEYS, msg, open, routeOf } from './helpers';

// Publishing at https://idpass.dev (owner's decision, 1 Dec 2026) in public demo mode
// (orchestrator's decision): the site lives at the domain root, and while sample content remains every
// page says so, asks not to be indexed, and robots.txt closes the site to crawlers.
const ROOT = new URL('..', import.meta.url).pathname;
const DIST = join(ROOT, 'dist');

function builtPages() {
  const out: string[] = [];
  const walk = (dir: string) => {
    for (const name of readdirSync(dir)) {
      const full = join(dir, name);
      if (statSync(full).isDirectory()) walk(full);
      else if (name.endsWith('.html')) out.push(full);
    }
  };
  walk(DIST);
  return out;
}

test.describe('static output', () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== 'chromium', 'Static check.');
  });

  test('the production defaults serve the site at the root of idpass.dev', () => {
    expect(SITE_URL).toBe('https://idpass.dev');
    expect(SITE_BASE).toBe('');
    expect(SITE_ROOT_URL).toBe('https://idpass.dev/');
    const index = readFileSync(join(DIST, 'index.html'), 'utf8');
    expect(index).toContain('http-equiv="refresh" content="0; url=/de"');
    expect(index).toContain('<link rel="canonical" href="https://idpass.dev/de">');
    const security = readFileSync(join(DIST, '.well-known/security.txt'), 'utf8');
    expect(security).toContain('Canonical: https://idpass.dev/.well-known/security.txt');
    expect(security).toMatch(/^Policy: https:\/\/idpass\.dev\/de\/trust-center#report$/m);
    const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
    for (const loc of [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])) expect(loc).toMatch(/^https:\/\/idpass\.dev\/(de|en-gb|tr)(\/|$)/);
  });

  test('no built page refers to the old project path', () => {
    const bad: string[] = [];
    for (const file of builtPages()) {
      const html = readFileSync(file, 'utf8');
      if (/(href|src|srcset|content|action)="[^"]*\/idpass\.dev\//.test(html.replace(/https:\/\/github\.com\/atonota\/idpass\.dev[^"]*/g, ''))) bad.push(file.slice(DIST.length + 1));
    }
    expect(bad).toEqual([]);
  });

  test('public demo mode: every page shows the notice and noindex, and robots.txt closes the site', () => {
    const pages = builtPages();
    expect(pages.length).toBeGreaterThan(150);
    for (const file of pages) {
      const html = readFileSync(file, 'utf8');
      const where = file.slice(DIST.length + 1);
      expect(html, `${where}: notice`).toContain('data-demo-notice');
      expect((html.match(/<meta name="robots" content="noindex">/g) ?? []).length, `${where}: one noindex`).toBe(1);
    }
    const robots = readFileSync(join(DIST, 'robots.txt'), 'utf8');
    expect(robots).toMatch(/^User-agent: \*$/m);
    expect(robots).toMatch(/^Disallow: \/$/m);
    expect(robots).not.toMatch(/^Allow:/m);
  });

  test('the publish lock stays strict, and its demo-public mode passes only on this built output', () => {
    let strict = 0;
    try {
      execFileSync('node', ['scripts/check-publish.mjs'], { cwd: ROOT, stdio: 'pipe' });
    } catch (error: any) {
      strict = error.status;
    }
    expect(strict, 'strict lock fails while sample content remains').toBe(1);
    const output = execFileSync('node', ['scripts/check-publish.mjs', '--demo-public'], { cwd: ROOT, stdio: 'pipe' }).toString();
    expect(output).toContain('Örnek içerik kipinde yayın kilidi açık');
  });

  test('the deploy workflow builds for the root and runs the demo-public lock before the Pages upload', () => {
    const workflow = readFileSync(join(ROOT, '.github/workflows/deploy.yml'), 'utf8');
    expect(workflow).toMatch(/SITE_URL: https:\/\/idpass\.dev/);
    expect(workflow).toMatch(/SITE_BASE: ''/);
    const lock = workflow.indexOf('check:publish -- --demo-public');
    const upload = workflow.indexOf('actions/upload-pages-artifact@');
    const tests = workflow.indexOf('npx playwright test');
    expect(lock).toBeGreaterThan(tests);
    expect(upload).toBeGreaterThan(lock);
    expect(workflow).toContain('actions/deploy-pages@');
    expect(existsSync(join(DIST, 'CNAME')), 'no CNAME file: the domain is set in the repository settings').toBe(false);
  });
});

test.describe('the notice in the browser', () => {
  for (const l of LOCALES) {
    test(`${l.code}: the notice is the first thing on the page, in the page language`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 568 });
      for (const key of SAMPLE_KEYS) {
        const route = routeOf(key, l.code);
        if (!route) continue;
        await open(page, route.path);
        const bar = page.locator('header.site-header [data-demo-notice]');
        await expect(bar, route.path).toHaveText(msg(l.code, 'demo.notice'));
        await expect(bar).toBeVisible();
        const top = await bar.evaluate((el) => el.getBoundingClientRect().top + scrollY);
        expect(top, `${route.path}: notice at the top`).toBeLessThanOrEqual(1);
      }
    });
  }

  test('the 404 page shows the notice in the language of its address', async ({ page }) => {
    for (const l of LOCALES) {
      await page.goto(`${l.prefix}/gibt-es-nicht`);
      await expect(page.locator('[data-demo-notice]')).toHaveText(msg(l.code, 'demo.notice'));
    }
  });

  test('every route answers at the root address', async ({ request }) => {
    test.skip(test.info().project.name !== 'chromium', 'One engine is enough.');
    for (const r of ROUTES.filter((x) => x.locale === 'de-DE')) expect((await request.get(`/${r.path}`)).status(), r.path).toBe(200);
  });
});
