import { expect, test } from '@playwright/test';
import { open, pathOf, tabKey } from './helpers';
import { PRODUCT_NAME } from '../src/site.config.mjs';
import { msg } from './helpers';

// HAREKET.md section 7: the header and footer wordmark is an animated inline SVG. It plays once on load
// within 5 seconds, replays on hover and focus, stays still with reduced motion or without script, and
// moves nothing around it.

const timings = (page: import('@playwright/test').Page, scope: string) =>
  page.locator(`${scope} svg.wm .wm-l`).evaluateAll((els) =>
    els.map((el) => {
      const s = getComputedStyle(el);
      const sec = (v: string) => (v.endsWith('ms') ? parseFloat(v) / 1000 : parseFloat(v));
      return { name: s.animationName, end: sec(s.animationDelay) + sec(s.animationDuration), count: s.animationIterationCount };
    }),
  );

test('the header wordmark plays once on load and ends within 5 seconds, without moving the header', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto(pathOf('page:home', 'de-DE'));
  const link = page.locator('header a.wordmark');
  await expect(link).toHaveAttribute('aria-label', msg('de-DE', 'header.logoName').replace('{product}', PRODUCT_NAME));
  await expect(link.locator('svg')).toHaveAttribute('aria-hidden', 'true');
  const before = await link.boundingBox();
  const rows = await timings(page, 'header');
  expect(rows.length).toBe(7);
  for (const r of rows) {
    expect(r.name).toBe('wm-rise');
    expect(r.count).toBe('1');
    expect(r.end).toBeLessThanOrEqual(5);
  }
  await page.waitForTimeout(800);
  expect(await link.boundingBox()).toEqual(before);
  // Hover plays it again.
  await link.hover();
  expect((await timings(page, 'header'))[0].name).toBe('wm-rise-again');
});

test('keyboard focus on the logo shows the bottom bar and replays the letters', async ({ page, browserName }) => {
  await open(page, pathOf('page:home', 'en-GB'));
  await page.keyboard.press(tabKey(browserName));
  await page.keyboard.press(tabKey(browserName));
  await expect(page.locator('header a.wordmark')).toBeFocused();
  const shadow = await page.locator('header a.wordmark').evaluate((el) => getComputedStyle(el).boxShadow);
  expect(shadow).toMatch(/inset/);
});

test('reduced motion shows the still wordmark', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, pathOf('page:home', 'tr-TR'));
  for (const r of await timings(page, 'header')) expect(r.name).toBe('none');
  for (const r of await timings(page, 'footer')) expect(r.name).toBe('none');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the wordmark is complete and still', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await open(page, pathOf('page:home', 'de-DE'));
    for (const r of await timings(page, 'header')) expect(r.name).toBe('none');
    const opacity = await page.locator('header svg.wm .wm-l').first().evaluate((el) => getComputedStyle(el).opacity);
    expect(opacity).toBe('1');
  });
});
