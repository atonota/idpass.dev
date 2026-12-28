// The keyboard focus on the main content (skip link, cookie decision) is visible on the screen: one straight
// bar, no ring. Measured in real screenshots, because a style on the element says nothing about what covers it.
import { expect, test, type Page } from '@playwright/test';
import sharp from 'sharp';
import { CONSENT_STORAGE_KEY } from '../src/site.config.mjs';
import { NO_CONSENT } from '../playwright.config';
import { focusIndicatorProblem, open, pathOf, tabKey } from './helpers';

test.use({ storageState: NO_CONSENT });

const BANNER = '[data-consent-banner]';
const HOME = pathOf('page:home', 'tr-TR');
const COOKIES = pathOf('page:cookies', 'tr-TR');
const channel = (v: number) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
const light = ([r, g, b]: number[]) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
const contrast = (a: number[], b: number[]) => (Math.max(light(a), light(b)) + 0.05) / (Math.min(light(a), light(b)) + 0.05);
const pixels = async (page: Page) => sharp(await page.screenshot({ scale: 'css' })).removeAlpha().raw().toBuffer({ resolveWithObject: true });

/** Bands of the focus colour that run across the whole screen, and how much of the side edges has that colour. */
async function bars(page: Page) {
  const colour = await page.evaluate(() => {
    const probe = document.createElement('i');
    probe.style.color = 'var(--c-focus)';
    document.body.append(probe);
    const c = getComputedStyle(probe).color;
    probe.remove();
    return c.match(/\d+/g)!.slice(0, 3).map(Number);
  });
  const { data, info } = await pixels(page);
  const at = (x: number, y: number) => [0, 1, 2].map((i) => data[(y * info.width + x) * 3 + i]);
  const same = (p: number[]) => p.every((v, i) => Math.abs(v - colour[i]) <= 6);
  const found: { top: number; height: number; contrast: number }[] = [];
  for (let y = 0, from = -1; y <= info.height; y += 1) {
    let hits = 0;
    if (y < info.height) for (let x = 0; x < info.width; x += 1) if (same(at(x, y))) hits += 1;
    const full = hits >= info.width * 0.97;
    if (full && from < 0) from = y;
    if (!full && from >= 0) {
      // One clear edge along the whole width is enough.
      const edge = (row: number) => row < 0 || row >= info.height ? 0 : Math.min(...Array.from({ length: Math.floor(info.width / 4) }, (_, i) => contrast(at(i * 4, row), colour)));
      found.push({ top: from, height: y - from, contrast: Math.max(edge(from - 1), edge(y)) });
      from = -1;
    }
  }
  const side = (x: number) => {
    let n = 0;
    for (let y = 0; y < info.height; y += 1) if (same(at(x, y))) n += 1;
    return n / info.height;
  };
  return { found, sides: Math.max(side(0), side(info.width - 1)) };
}

async function expectOneBar(page: Page, where: string) {
  const { found, sides } = await bars(page);
  expect(found.length, `${where}: bars ${JSON.stringify(found)}`).toBe(1);
  expect(found[0].height, where).toBeGreaterThanOrEqual(3);
  expect(found[0].height, where).toBeLessThanOrEqual(6);
  expect(found[0].contrast, `${where}: contrast along one edge`).toBeGreaterThanOrEqual(3);
  expect(sides, `${where}: no ring`).toBeLessThan(0.1);
}

async function openBanner(page: Page, path: string) {
  await open(page, path);
  if (await page.evaluate((k) => localStorage.getItem(k), CONSENT_STORAGE_KEY)) {
    await page.evaluate((k) => localStorage.removeItem(k), CONSENT_STORAGE_KEY);
    await open(page, path);
  }
  await expect(page.locator(BANNER)).toHaveClass(/is-open/);
  await page.waitForTimeout(400);
}

async function decide(page: Page, path: string, y: number, by: 'keyboard' | 'pointer', way: string) {
  await openBanner(page, path);
  await page.keyboard.press('Tab');
  const button = page.locator(`${BANNER} [data-consent-action="${way}"]`);
  if (by === 'keyboard') await button.focus();
  await page.evaluate((top) => window.scrollTo({ top, behavior: 'instant' }), y);
  if (by === 'keyboard') await page.keyboard.press('Enter');
  else await button.click();
  await expect(page.locator(BANNER)).toBeHidden();
  if (by === 'keyboard') await expect(page.locator('main')).toBeFocused();
  expect(await page.evaluate(() => scrollY), 'the page stays').toBe(y);
  await page.mouse.move(0, 0);
  await page.waitForTimeout(700);
}

for (const [width, height] of [[320, 640], [640, 320], [1280, 800]] as const) {
  // The cookie policy is a long reading page: a progress line lies at the top edge of the screen there.
  for (const [name, path] of [['home', HOME], ['policy', COOKIES]] as const) {
    for (const scheme of ['light', 'dark'] as const) {
      test(`${name} ${width} x ${height}, ${scheme}: a decision by keyboard shows one bar on the screen, by pointer none`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await page.emulateMedia({ colorScheme: scheme, reducedMotion: scheme === 'light' ? 'reduce' : 'no-preference' });
        for (const y of [0, 700]) {
          for (const way of ['accept', 'reject']) {
            await decide(page, path, y, 'keyboard', way);
            await expectOneBar(page, `${way} at ${y}`);
          }
          await decide(page, path, y, 'pointer', 'reject');
          expect((await bars(page)).found, `pointer at ${y}`).toEqual([]);
        }
      });
    }
  }

  test(`${width} x ${height}: the skip link to the content shows the bar, which takes no room`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await decide(page, HOME, 0, 'pointer', 'reject');
    await page.locator('.skip-link').focus();
    await page.keyboard.press(tabKey(browserName));
    await page.keyboard.press(tabKey(browserName, true));
    await expect(page.locator('.skip-link')).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
    await page.waitForTimeout(300);
    await expectOneBar(page, 'skip link');
    const top = () => page.locator('main > :first-child').evaluate((e) => e.getBoundingClientRect().top + scrollY);
    const on = await top();
    await page.evaluate(() => (document.activeElement as HTMLElement).blur());
    expect(await top()).toBe(on);
  });

  // A visitor who walks the whole page with Tab meets the banner at the end of the document. The main content
  // is out of view there: the focus goes to the footer link that reopens the banner.
  test(`end of the page, ${width} x ${height}: a decision by keyboard keeps a visible focus on the screen`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await openBanner(page, HOME);
    const reject = page.locator(`${BANNER} [data-consent-action="reject"]`);
    for (let i = 0; i < 120 && !(await reject.evaluate((e) => e === document.activeElement)); i += 1) await page.keyboard.press(tabKey(browserName));
    await expect(reject).toBeFocused();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.keyboard.press('Enter');
    await expect(page.locator(BANNER)).toBeHidden();
    await page.waitForTimeout(300);
    const link = page.locator('footer [data-consent-open]');
    await expect(link).toBeFocused();
    await expect(link).toBeInViewport({ ratio: 1 });
    expect(await focusIndicatorProblem(page)).toBe('');
    const a = (await pixels(page)).data;
    await link.evaluate((e: HTMLElement) => e.blur());
    await page.waitForTimeout(200);
    const b = (await pixels(page)).data;
    let changed = 0;
    for (let i = 0; i < a.length; i += 3) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 60) changed += 1;
    expect(changed, 'pixels of the mark').toBeGreaterThan(100);
  });
}

// High contrast (forced colours): the system replaces the bar's colour and shadow.
for (const [width, height] of [[320, 640], [1280, 800]] as const) {
  test(`forced colours, ${width} x ${height}: a decision by keyboard shows a line across the screen`, async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'forced colours exist in Chromium only');
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
    for (const y of [0, 700]) {
      await decide(page, HOME, y, 'keyboard', 'reject');
      const a = (await pixels(page)).data;
      await page.evaluate(() => (document.activeElement as HTMLElement).blur());
      await page.waitForTimeout(150);
      const b = (await pixels(page)).data;
      let rows = 0;
      for (let r = 0; r < height; r += 1) {
        const start = r * width * 3;
        const fresh = [0, 1, 2].reduce((sum, i) => sum + Math.abs(a[start + i] - b[start + i]), 0) > 60;
        const one = Array.from({ length: width }, (_, x) => x).every((x) => [0, 1, 2].every((i) => Math.abs(a[start + x * 3 + i] - a[start + i]) <= 6));
        if (fresh && one) rows += 1;
      }
      expect(rows, `${y}: rows of the line`).toBeGreaterThanOrEqual(2);
    }
  });
}

// The 404 page has the shared styles but no sticky header: its bar stays at the top edge of the screen.
for (const [width, height] of [[320, 640], [640, 320]] as const) {
  test(`404 page, ${width} x ${height}: the bar stays on the screen while the page scrolls`, async ({ page, browserName }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, '404.html');
    await page.keyboard.press(tabKey(browserName));
    await page.locator('.skip-link').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
    await page.evaluate(() => window.scrollTo({ top: 300, behavior: 'instant' }));
    expect(await page.evaluate(() => document.querySelector('main')!.getBoundingClientRect().top), 'the start of the content is out of view').toBeLessThan(0);
    await page.waitForTimeout(300);
    await expectOneBar(page, '404 scrolled');
  });
}

// Reopened from the footer, the banner gives the focus to its title, which is no control.
for (const scheme of ['light', 'dark'] as const) {
  test(`${scheme}: the title of the reopened banner shows the focus after the keyboard, not after the pointer`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    const title = page.locator('#consent-title');
    const link = page.locator('footer [data-consent-open]');
    const reopen = async (by: 'keyboard' | 'pointer') => {
      await decide(page, HOME, 0, 'pointer', 'reject');
      if (by === 'keyboard') {
        await page.keyboard.press('Tab');
        await link.focus();
        await page.keyboard.press('Enter');
      } else await link.click();
      await expect(title).toBeFocused();
      await page.waitForTimeout(400);
    };
    await reopen('pointer');
    expect(await focusIndicatorProblem(page)).toContain('no visible focus indicator');
    await reopen('keyboard');
    expect(await focusIndicatorProblem(page)).toBe('');
    const box = (await title.boundingBox())!;
    const clip = { x: 0, y: Math.floor(box.y) - 4, width: 320, height: Math.ceil(box.height) + 12 };
    const shot = async () => sharp(await page.screenshot({ scale: 'css', clip })).removeAlpha().raw().toBuffer();
    const a = await shot();
    await title.evaluate((e: HTMLElement) => e.blur());
    await page.waitForTimeout(200);
    const b = await shot();
    let changed = 0;
    for (let i = 0; i < a.length; i += 3) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 60) changed += 1;
    expect(changed, 'pixels of the mark').toBeGreaterThan(100);
  });
}
