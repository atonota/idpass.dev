import { expect, test } from '@playwright/test';
import { open, pathOf } from './helpers';

// The closing photo band: its photo moves more slowly than the page (scroll-driven parallax inside the
// band's mask) and stays still with reduced motion.
test('the photo band has a parallax background that stays inside its mask', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, pathOf('page:home', 'tr-TR'));
  const supported = await page.evaluate(() => CSS.supports('animation-timeline: view()'));
  test.skip(!supported, 'This engine has no scroll-driven animations; the photo stays still.');
  const band = page.locator('.band');
  const img = band.locator('.band-photo img');
  expect(await img.evaluate((el) => getComputedStyle(el).animationName)).toBe('band-parallax');
  expect(await band.evaluate((el) => getComputedStyle(el).overflow)).toBe('hidden');
  await band.scrollIntoViewIfNeeded();
  const offset = () => img.evaluate((el) => el.getBoundingClientRect().top - el.closest('.band')!.getBoundingClientRect().top);
  const a = await offset();
  await page.mouse.wheel(0, 300);
  await page.waitForTimeout(200);
  const b = await offset();
  expect(Math.abs(a - b)).toBeGreaterThan(0.5);
  // No edge of the photo shows inside the band.
  const edges = await img.evaluate((el) => {
    const i = el.getBoundingClientRect();
    const m = el.closest('.band')!.getBoundingClientRect();
    return { top: i.top <= m.top + 0.5, bottom: i.bottom >= m.bottom - 0.5 };
  });
  expect(edges).toEqual({ top: true, bottom: true });
});

test('with reduced motion the band photo stays still', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, pathOf('page:home', 'de-DE'));
  expect(await page.locator('.band-photo img').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
});
