import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { PRODUCT_NAME } from '../src/site.config.mjs';
import { msg, open, pathOf, tabKey } from './helpers';

// RENK-IDPASS.md section 4 and HAREKET.md section 7: every small logo (header, footer, 404) is the
// official moving logo file itself. It plays once, ends within 5 seconds, rests in the colours of its
// still frame, plays again on hover and focus, stays still with reduced motion or without script, and
// moves nothing around it.

const ROOT = new URL('..', import.meta.url).pathname;
const LOGO_PATH = 'brand/idp-pass-logo.svg';
// The official file lives outside this repository; CI has only its pinned SHA-256.
const OFFICIAL = join(ROOT, '../../logo-repo/idp-pass-logo.svg');
const OFFICIAL_SHA256 = 'd3eeb6f5310df315c5c6a4acc62817196efbed3cef5a827b0c3948bca88f4b22';
// Colours of the still frame (the file's fallback picture): "id" red, the added "p" green, "pass" cyan.
const STILL_FILLS = { i: 'rgb(247, 168, 162)', d: 'rgb(247, 168, 162)', p1: 'rgb(174, 229, 160)', p2: 'rgb(154, 221, 227)', a: 'rgb(154, 221, 227)', s1: 'rgb(154, 221, 227)', s2: 'rgb(154, 221, 227)' };

type LogoState = { view: string; busy: boolean; fills: string[] };
const logoState = (mark: Locator) =>
  mark.locator('object').evaluate((el: HTMLObjectElement) => {
    const view = el.contentDocument?.defaultView as (Window & { logoDemo?: { state(): LogoState } }) | null;
    return view?.logoDemo?.state() ?? null;
  });
const fillsOf = (s: LogoState | null) => Object.fromEntries((s?.fills ?? []).map((f) => f.split('=')));

async function waitForRest(page: Page, mark: Locator, plays: number) {
  await expect(mark).toHaveAttribute('data-plays', String(plays));
  await expect(mark).toHaveAttribute('data-state', 'rest', { timeout: 5000 });
}

test.describe('static checks', () => {
  test.beforeEach(({}, info) => test.skip(info.project.name !== 'chromium', 'Static check.'));

  test('the logo file in the build is byte-identical to the official file', () => {
    const built = readFileSync(join(ROOT, 'dist', LOGO_PATH));
    expect(createHash('sha256').update(built).digest('hex')).toBe(OFFICIAL_SHA256);
    if (existsSync(OFFICIAL)) expect(built.equals(readFileSync(OFFICIAL)), 'same bytes as logo-repo/idp-pass-logo.svg').toBe(true);
  });

  test('no page draws its own copy of the logo letters', () => {
    // The outline of "d" from the official file. Only the file itself may hold it.
    const glyph = 'M26.1 1Q19.2 1 13.85 -2.3';
    const pages: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walk(path);
        else if (/\.(html|css|js)$/.test(name)) pages.push(path);
      }
    };
    walk(join(ROOT, 'dist'));
    expect(pages.length).toBeGreaterThan(10);
    const copies = pages.filter((p) => readFileSync(p, 'utf8').includes(glyph));
    expect(copies, 'files with their own logo outlines').toEqual([]);
  });
});

test('the header logo is the official file, plays once within 5 seconds and rests in the still colours', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page, pathOf('product:idp-pass', 'de-DE'));
  const link = page.locator('header a.wordmark');
  await expect(link).toHaveAttribute('aria-label', msg('de-DE', 'header.logoName').replace('{product}', PRODUCT_NAME));
  const mark = link.locator('[data-logo-mark]');
  await expect(mark).toHaveAttribute('aria-hidden', 'true');
  await expect(mark.locator('img')).toHaveAttribute('src', new RegExp(`${LOGO_PATH}$`));
  const before = await link.boundingBox();
  await expect(mark).toHaveAttribute('data-state', 'playing');
  const started = Date.now();
  await expect(mark.locator('object')).toHaveAttribute('data', new RegExp(`${LOGO_PATH}$`));
  await expect(mark).toHaveAttribute('data-state', 'rest', { timeout: 5000 });
  expect(Date.now() - started, 'one play lasts at most 5 seconds').toBeLessThanOrEqual(5000);
  const rest = await logoState(mark);
  expect(rest?.view).toBe('idp pass');
  expect(rest?.busy).toBe(false);
  expect(fillsOf(rest)).toEqual(STILL_FILLS);
  expect(await link.boundingBox(), 'the header does not move while the logo plays').toEqual(before);
  // It does not start again by itself.
  await page.waitForTimeout(2500);
  await expect(mark).toHaveAttribute('data-plays', '1');
  await expect(mark).toHaveAttribute('data-state', 'rest');
});

test('hover and keyboard focus play the header logo again', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page, pathOf('page:home', 'en-GB'));
  const link = page.locator('header a.wordmark');
  const mark = link.locator('[data-logo-mark]');
  await waitForRest(page, mark, 1);
  await link.hover();
  await waitForRest(page, mark, 2);
  expect(fillsOf(await logoState(mark))).toEqual(STILL_FILLS);
  await page.mouse.move(800, 600);
  await page.keyboard.press(tabKey(browserName));
  await page.keyboard.press(tabKey(browserName));
  await expect(link).toBeFocused();
  await waitForRest(page, mark, 3);
  const shadow = await link.evaluate((el) => getComputedStyle(el).boxShadow);
  expect(shadow).toMatch(/inset/);
});

test('the footer logo plays when it scrolls into view', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page, pathOf('page:contact', 'tr-TR'));
  const mark = page.locator('footer [data-logo-mark]');
  await expect(mark).toHaveAttribute('data-state', 'still');
  await expect(mark.locator('object')).toHaveCount(0);
  await mark.scrollIntoViewIfNeeded();
  await waitForRest(page, mark, 1);
  expect(fillsOf(await logoState(mark))).toEqual(STILL_FILLS);
});

test('the 404 page uses the same moving logo', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('en/gibt-es-nicht');
  const mark = page.locator('header a.wordmark [data-logo-mark]');
  await expect(mark.locator('img')).toHaveAttribute('src', new RegExp(`${LOGO_PATH}$`));
  await waitForRest(page, mark, 1);
  await expect(page.locator('footer [data-logo-mark] img')).toHaveAttribute('src', new RegExp(`${LOGO_PATH}$`));
});

test('reduced motion shows the still logo and loads no live copy', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, pathOf('page:home', 'tr-TR'));
  await page.waitForTimeout(500);
  for (const scope of ['header', 'footer']) {
    const mark = page.locator(`${scope} [data-logo-mark]`);
    await expect(mark).toHaveAttribute('data-state', 'still');
    await expect(mark.locator('object')).toHaveCount(0);
    await expect(mark.locator('img')).toBeVisible();
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the logo shows complete and still', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await open(page, pathOf('page:home', 'de-DE'));
    const img = page.locator('header [data-logo-mark] img');
    await expect(img).toBeVisible();
    expect(await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  });
});

// iPhone Safari drew the header logo as an empty navy pill: the mark had no width of its own.
// The mark now carries an explicit width, so every engine draws the whole logo.
test('the header and footer logos keep their full width on a narrow phone', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, pathOf('page:home', 'tr-TR'));
  for (const scope of ['header', 'footer']) {
    const mark = page.locator(`${scope} [data-logo-mark]`);
    await mark.scrollIntoViewIfNeeded();
    const box = await mark.boundingBox();
    expect(box, `${scope} logo is drawn`).not.toBeNull();
    expect(box!.width / box!.height, `${scope} logo keeps the 420 / 160 shape`).toBeCloseTo(420 / 160, 1);
    const img = await mark.locator('img').boundingBox();
    expect(img!.width, `${scope} picture fills the mark`).toBeCloseTo(box!.width, 0);
  }
  // Playwright's WebKit draws the logo even without the fix; iPhone Safari 26 does not.
  // So the rule itself is checked: the mark sets its own width and does not shrink in the header row.
  const rule = await page.locator('header [data-logo-mark]').evaluate((el) => {
    const cs = getComputedStyle(el);
    return { width: parseFloat(cs.width), height: parseFloat(cs.height), shrink: cs.flexShrink, minWidth: cs.minWidth };
  });
  expect(rule.width / rule.height).toBeCloseTo(420 / 160, 1);
  const source = readFileSync(new URL('../src/components/LogoMark.astro', import.meta.url), 'utf8');
  expect(source).toMatch(/\.logo-mark \{[^}]*inline-size: calc\(1\.9em \* 420 \/ 160\);[^}]*flex: none;/s);
});
