import { expect, test, type Page } from '@playwright/test';
import { NO_CONSENT } from '../playwright.config';
import { CONSENT_STORAGE_KEY } from '../src/site.config.mjs';
import { holdMeasurement, open, pathOf } from './helpers';

// Opening and closing the consent banner can overlap: a visitor decides and at once opens the settings
// again, or decides before the slide-in has started. The last action counts; an earlier one that
// finishes late must not undo it.

test.use({ storageState: NO_CONSENT });

const banner = (page: Page) => page.locator('[data-consent-banner]');
const stored = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), CONSENT_STORAGE_KEY);

/** Waits until the banner's own slide is over, then one more moment for late handlers. */
const slideOver = (page: Page) =>
  banner(page).evaluate(async (el) => {
    await Promise.allSettled(el.getAnimations().map((a) => a.finished));
    await new Promise((r) => setTimeout(r, 400));
  });

for (const wait of [0, 120]) {
  test(`reopening ${wait} ms after a decision, while the banner still closes, keeps it open`, async ({ page }) => {
    await holdMeasurement(page);
    await open(page, pathOf('page:home', 'en-GB'));
    await expect(banner(page)).toHaveClass(/is-open/);
    await slideOver(page);
    const closing = await page.evaluate(async (ms) => {
      const box = document.querySelector<HTMLElement>('[data-consent-banner]')!;
      box.querySelector<HTMLElement>('[data-consent-action="accept"]')!.click();
      if (ms) await new Promise((r) => setTimeout(r, ms));
      const stillClosing = !box.hidden;
      document.querySelector<HTMLElement>('footer a[data-consent-open]')!.click();
      return stillClosing;
    }, wait);
    expect(closing, 'the banner was still closing when it was reopened').toBe(true);
    await expect(banner(page)).toHaveClass(/is-open/);
    await slideOver(page);
    await expect(banner(page)).toBeVisible();
    await expect(page.locator('[data-consent-skip]')).not.toHaveAttribute('hidden');
    await expect(page.locator('#consent-title')).toBeFocused();
    // The page still keeps room for the banner, so its last lines stay reachable.
    await expect.poll(() => page.evaluate(() => parseFloat(document.body.style.paddingBlockEnd) - document.querySelector<HTMLElement>('[data-consent-banner]')!.offsetHeight)).toBe(0);

    // Withdrawing works at the first try, the banner closes and focus returns to the footer link.
    await page.locator('[data-consent-action="reject"]').click();
    await expect(banner(page)).toBeHidden();
    await expect(banner(page)).toHaveAttribute('hidden');
    await expect.poll(() => page.evaluate(() => document.body.style.paddingBlockEnd)).toBe('');
    await expect(page.locator('footer a[data-consent-open]')).toBeFocused();
    expect(await stored(page)).toMatchObject({ v: 1, analytics: false, marketing: false });
  });
}

test('a decision before the slide-in starts closes the banner for good', async ({ page }) => {
  await holdMeasurement(page);
  await open(page, pathOf('page:home', 'en-GB'));
  await page.locator('[data-consent-action="reject"]').click();
  await expect(banner(page)).toHaveAttribute('hidden');
  await page.evaluate(() => {
    document.querySelector<HTMLElement>('footer a[data-consent-open]')!.click();
    document.querySelector<HTMLElement>('[data-consent-action="reject"]')!.click();
  });
  await slideOver(page);
  await expect(banner(page)).toHaveAttribute('hidden');
  await expect(banner(page)).not.toHaveClass(/is-open/);
  await expect(page.locator('footer a[data-consent-open]')).toBeFocused();
});

test('with reduced motion, reopening right after a decision keeps the banner open', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await holdMeasurement(page);
  await open(page, pathOf('page:home', 'en-GB'));
  await expect(banner(page)).toHaveClass(/is-open/);
  await page.evaluate(() => {
    document.querySelector<HTMLElement>('[data-consent-action="accept"]')!.click();
    document.querySelector<HTMLElement>('footer a[data-consent-open]')!.click();
  });
  await expect(banner(page)).toHaveClass(/is-open/);
  await slideOver(page);
  await expect(banner(page)).toBeVisible();
  await page.locator('[data-consent-action="reject"]').click();
  await expect(banner(page)).toHaveAttribute('hidden');
});
