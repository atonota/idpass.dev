import { expect, test } from '@playwright/test';
import { open, pathOf } from './helpers';

// The closing photo band is a fixed window onto its photo (HAREKET.md 6a): the photo stays still in the
// viewport while the band scrolls over it, and it shows only inside the band.
for (const size of [
  { width: 1366, height: 900 },
  { width: 390, height: 844 },
]) {
  test(`the band photo stays fixed in the view while the band scrolls over it (${size.width})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.setViewportSize(size);
    await open(page, pathOf('page:home', 'tr-TR'));
    const band = page.locator('.band').last();
    const img = band.locator('.band-photo img');
    await band.scrollIntoViewIfNeeded();
    await expect(band).toHaveClass(/is-near/);
    expect(await band.evaluate((el) => getComputedStyle(el).clipPath)).toMatch(/inset\(0/);
    expect(await band.locator('.band-photo').evaluate((el) => getComputedStyle(el).position)).toBe('fixed');
    const read = () => page.evaluate(() => {
      const b = document.querySelectorAll('.band');
      const band = b[b.length - 1];
      return { band: band.getBoundingClientRect().top, img: band.querySelector('.band-photo img')!.getBoundingClientRect().top };
    });
    const a = await read();
    await page.evaluate(() => window.scrollBy(0, -200));
    await page.waitForTimeout(100);
    const b = await read();
    // The band moved with the page, the photo did not.
    expect(Math.abs(b.band - a.band)).toBeGreaterThan(100);
    expect(Math.abs(b.img - a.img)).toBeLessThan(1);
    // The photo fills the viewport, so no edge shows inside the band.
    const box = (await img.boundingBox())!;
    expect(box.y).toBeLessThanOrEqual(0.5);
    expect(box.height).toBeGreaterThanOrEqual(size.height - 1);
  });
}

test('with reduced motion the band photo simply covers the band', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await open(page, pathOf('page:home', 'de-DE'));
  const band = page.locator('.band').last();
  await band.scrollIntoViewIfNeeded();
  expect(await band.locator('.band-photo').evaluate((el) => getComputedStyle(el).position)).toBe('absolute');
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the band photo covers the band and the text is readable', async ({ page }) => {
    await open(page, pathOf('page:home', 'en-GB'));
    const band = page.locator('.band').last();
    expect(await band.locator('.band-photo').evaluate((el) => getComputedStyle(el).position)).toBe('absolute');
    await expect(band.locator('h2')).toBeVisible();
  });
});
