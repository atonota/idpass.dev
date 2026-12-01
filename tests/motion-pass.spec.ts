import { expect, test } from '@playwright/test';
import { open, pathOf } from './helpers';

// HAREKET.md sections 1 to 5: image parallax inside fixed masks, reveal on entering the view,
// micro-interactions, and the sticky contents of long reading pages with a reading-progress bar.

const ARTICLE = () => pathOf('resource:connect-oidc', 'en-GB');

test('card photos move inside their mask with the scroll, only by transform', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Scroll-driven animations: Chromium.');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, pathOf('page:products', 'de-DE'));
  const img = page.locator('.card-photo img').first();
  const style = await img.evaluate((el) => {
    const s = getComputedStyle(el);
    return { name: s.animationName, timeline: (s as any).animationTimeline, scale: s.scale, mask: getComputedStyle(el.closest('.card-photo')!).overflow };
  });
  expect(style.name).toBe('parallax');
  expect(style.timeline).toMatch(/view/);
  expect(Number(style.scale)).toBeGreaterThan(1);
  expect(style.mask).toBe('hidden');
});

test('with reduced motion photos stand still and nothing waits to reveal', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, pathOf('page:products', 'de-DE'));
  expect(await page.locator('.card-photo img').first().evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  expect(await page.evaluate(() => document.documentElement.classList.contains('reveal'))).toBe(false);
  expect(await page.locator('[data-reveal]').count()).toBe(0);
});

test('blocks below the first view rise in once they enter it', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, pathOf('page:products', 'en-GB'));
  const waiting = page.locator('[data-reveal]').last();
  await expect(waiting).not.toHaveClass(/is-in/);
  expect(await waiting.evaluate((el) => getComputedStyle(el).opacity)).toBe('0');
  await waiting.scrollIntoViewIfNeeded();
  await expect(waiting).toHaveClass(/is-in/);
  await expect.poll(() => waiting.evaluate((el) => getComputedStyle(el).opacity)).toBe('1');
  // The jump passed the blocks above it; they show as well.
  expect(await page.locator('[data-reveal]:not(.is-in)').evaluateAll((els) => els.filter((el) => el.getBoundingClientRect().top < innerHeight).length)).toBe(0);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('every block is visible', async ({ page }) => {
    await open(page, pathOf('page:products', 'de-DE'));
    const hidden = await page.evaluate(() => Array.from(document.querySelectorAll('.blk, .card, .stats')).filter((el) => getComputedStyle(el).opacity !== '1').length);
    expect(hidden).toBe(0);
  });
});

test('a card lifts and its photo zooms on hover, and both return', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, pathOf('page:products', 'en-GB'));
  const card = page.locator('.card:has(.card-link)').first();
  await card.scrollIntoViewIfNeeded();
  await expect(card).toHaveClass(/is-in/);
  // Let the reveal finish (slow machines are still mid-fade here), so the resting position is the base.
  await card.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished.catch(() => undefined))));
  const read = () => card.evaluate((el) => ({ translate: getComputedStyle(el).translate, scale: getComputedStyle(el.querySelector('.card-photo img')!).scale }));
  const before = await read();
  await card.hover();
  await expect.poll(async () => (await read()).translate).not.toBe(before.translate);
  await page.mouse.move(5, 5);
  await expect.poll(async () => (await read()).translate).toBe(before.translate);
});

test('the contents of a long article stay in view on wide screens and do not stick on phones', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, ARTICLE());
  const aside = page.locator('.doc-aside');
  await expect(aside.locator('[data-contents] a')).not.toHaveCount(0);
  expect(await aside.evaluate((el) => getComputedStyle(el).position)).toBe('sticky');
  const last = page.locator('.doc-layout .body h2').last();
  await last.scrollIntoViewIfNeeded();
  const box = (await aside.boundingBox())!;
  expect(box.y).toBeGreaterThanOrEqual(0);
  expect(box.y).toBeLessThan(900);
  // The current section is marked in the contents.
  await expect(aside.locator('a[aria-current="location"]')).toHaveCount(1);
  // It never runs into the footer.
  const footer = (await page.locator('footer.site-footer').boundingBox())!;
  expect(box.y + box.height).toBeLessThanOrEqual(footer.y + 1);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await aside.evaluate((el) => getComputedStyle(el).position)).toBe('static');
});

test('long reading pages show a decorative reading-progress bar', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Scroll-driven animations: Chromium.');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await open(page, ARTICLE());
  const bar = page.locator('.reading-progress');
  await expect(bar).toHaveAttribute('aria-hidden', 'true');
  expect(await bar.evaluate((el) => getComputedStyle(el).animationName)).toBe('reading');
});
