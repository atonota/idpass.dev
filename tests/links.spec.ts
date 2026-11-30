import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { PAGES } from '../src/data/pages.mjs';
import { GUIDELINE, SECURITY_REPORT_URL, SITE_BASE, SITE_ORIGIN_URL } from '../src/site.config.mjs';
import { ALL_PATHS, open } from './helpers';

test.describe('internal links', () => {
  test('every internal link and fragment resolves', async ({ page, request, baseURL }) => {
    test.skip(test.info().project.name !== 'chromium', 'One engine is enough for link resolution.');
    const origin = new URL(baseURL!).origin;
    const targets = new Map<string, Set<string>>();
    const ids = new Map<string, Set<string>>();
    for (const path of [...ALL_PATHS, 'bu-sayfa-yok/']) {
      if (path === 'bu-sayfa-yok/') await page.goto(path);
      else await open(page, path);
      const found = await page.evaluate(() => ({
        links: Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href]')).map((a) => a.href),
        ids: Array.from(document.querySelectorAll('[id]')).map((el) => el.id),
      }));
      ids.set(new URL(page.url()).pathname, new Set(found.ids));
      for (const href of found.links) {
        const url = new URL(href);
        if (url.origin !== origin) continue;
        const key = url.pathname;
        if (!targets.has(key)) targets.set(key, new Set());
        if (url.hash) targets.get(key)!.add(decodeURIComponent(url.hash.slice(1)));
      }
    }
    expect(targets.size).toBeGreaterThan(10);
    for (const [pathname, fragments] of targets) {
      expect(pathname.startsWith(SITE_BASE), `${pathname} stays under ${SITE_BASE}`).toBe(true);
      const response = await request.get(`${origin}${pathname}`);
      expect(response.status(), pathname).toBe(200);
      if (fragments.size === 0) continue;
      if (!ids.has(pathname)) {
        await open(page, pathname);
        ids.set(pathname, new Set(await page.evaluate(() => Array.from(document.querySelectorAll('[id]')).map((el) => el.id))));
      }
      for (const fragment of fragments) expect(ids.get(pathname)!.has(fragment), `${pathname}#${fragment}`).toBe(true);
    }
  });

  test('missing pages answer 404 with a way home', async ({ page }) => {
    const response = await page.goto('bu-sayfa-yok/');
    expect(response?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.getByRole('main').getByRole('link', { name: 'Ana sayfaya dönün' })).toHaveAttribute('href', SITE_BASE);
  });
});

test.describe('machine-readable files', () => {
  test('robots.txt points to the sitemap', async ({ request }) => {
    const response = await request.get('robots.txt');
    expect(response.status()).toBe(200);
    const text = await response.text();
    expect(text).toContain('User-agent: *');
    expect(text).toContain(`Sitemap: ${SITE_ORIGIN_URL}sitemap.xml`);
  });

  test('sitemap.xml lists every public page and not the 404 page', async ({ request }) => {
    const response = await request.get('sitemap.xml');
    expect(response.status()).toBe(200);
    const xml = await response.text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).sort();
    expect(locs).toEqual(PAGES.map((p) => `${SITE_ORIGIN_URL}${p.path}`).sort());
  });

  test('security.txt follows RFC 9116', async ({ request }) => {
    const response = await request.get('.well-known/security.txt');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/plain');
    const text = await response.text();
    expect(text).toContain(`Contact: ${SECURITY_REPORT_URL}`);
    expect(text).toContain(`Canonical: ${SITE_ORIGIN_URL}.well-known/security.txt`);
    expect(text).toContain(`Policy: ${SITE_ORIGIN_URL}guvenlik/`);
    expect(text).toMatch(/^Preferred-Languages: tr, en$/m);
    const expires = Date.parse(text.match(/^Expires: (.+)$/m)?.[1] ?? '');
    const now = Date.now();
    expect(expires, 'Expires is in the future').toBeGreaterThan(now);
    expect(expires - now, 'Expires is at most one year ahead').toBeLessThanOrEqual(366 * 24 * 3600 * 1000);
  });
});

test.describe('logo asset', () => {
  test('the published logo is byte-identical to the brand asset', async ({ request }) => {
    // SHA-256 of idp-pass-logo.svg from the logo work (30 Nov 2026). The file is never edited by hand.
    const expected = 'd3eeb6f5310df315c5c6a4acc62817196efbed3cef5a827b0c3948bca88f4b22';
    const local = await readFile(new URL('../public/brand/idp-pass-logo.svg', import.meta.url));
    expect(createHash('sha256').update(local).digest('hex')).toBe(expected);
    const served = await (await request.get('brand/idp-pass-logo.svg')).body();
    expect(createHash('sha256').update(served).digest('hex')).toBe(expected);
  });
});

test.describe('guideline documents hub', () => {
  test('links every requirement from G-157 to G-167', async ({ page }) => {
    await open(page, 'belgeler/');
    for (let n = 157; n <= 167; n += 1) {
      await expect(page.locator(`a[href="${GUIDELINE.requirements}#req-G-${n}"]`)).toHaveCount(1);
    }
  });

  // Network check against the live guideline site. Opt in with CHECK_EXTERNAL=1; CI stays offline-safe.
  test('external guideline addresses answer 200', async ({ page, request }) => {
    test.skip(!process.env.CHECK_EXTERNAL, 'Set CHECK_EXTERNAL=1 to call the live guideline site.');
    test.skip(test.info().project.name !== 'chromium', 'One engine is enough.');
    await open(page, 'belgeler/');
    const hrefs = await page.evaluate(() => Array.from(document.querySelectorAll<HTMLAnchorElement>('main a[href^="https://karacaismail.github.io/"]')).map((a) => a.href.split('#')[0]));
    expect(hrefs.length).toBeGreaterThan(5);
    for (const href of new Set(hrefs)) expect((await request.get(href)).status(), href).toBe(200);
  });
});
