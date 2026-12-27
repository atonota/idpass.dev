import { expect, test, type Page } from '@playwright/test';
import { CONSENT_STORAGE_KEY } from '../src/site.config.mjs';
import { holdMeasurement, open, pathOf } from './helpers';

// Pressing twice must not cost the visitor anything: a second press on the closing banner changes
// neither the choice nor the focus, and the footer link on an open banner keeps unsaved settings.

test.use({ storageState: { cookies: [], origins: [] } });

const banner = (page: Page) => page.locator('[data-consent-banner]');
const link = (page: Page) => page.locator('footer a[data-consent-open]');
const stored = (page: Page) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? 'null'), CONSENT_STORAGE_KEY);
const slideOver = (page: Page) => banner(page).evaluate((el) => Promise.allSettled(el.getAnimations().map((a) => a.finished)).then(() => undefined));
/** A slow slide leaves time for the second press on a busy machine. */
const slowSlide = (page: Page) => page.evaluate(() => document.documentElement.style.setProperty('--dur', '4s'));

/** The first choice is made, then the footer link opens the banner again. */
async function openFromLink(page: Page) {
  await holdMeasurement(page);
  await open(page, pathOf('page:home', 'en-GB'));
  await page.locator('[data-consent-action="reject"]').click();
  await expect(banner(page)).toHaveAttribute('hidden');
  await link(page).click();
  await expect(page.locator('#consent-title')).toBeFocused();
  await slideOver(page);
}

test('a second mouse press on the closing banner leaves the focus on the link that opened it', async ({ page }) => {
  await openFromLink(page);
  const box = (await page.locator('[data-consent-action="accept"]').boundingBox())!;
  await slowSlide(page);
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  await page.mouse.click(x, y);
  await expect(link(page)).toBeFocused();
  await page.mouse.click(x, y);
  await expect(banner(page), 'the second press came while the banner was closing').not.toHaveAttribute('hidden');
  await expect(link(page)).toBeFocused();
  await expect(banner(page)).toHaveAttribute('hidden');
  await expect(link(page)).toBeFocused();
});

test('a second decision on the closing banner is ignored: the first one stays and is announced once', async ({ page }) => {
  await openFromLink(page);
  await slowSlide(page);
  const changes = await page.evaluate(() => {
    let count = 0;
    window.addEventListener('consent:change', () => count++);
    document.querySelector<HTMLElement>('[data-consent-action="reject"]')!.click();
    document.querySelector<HTMLElement>('[data-consent-action="accept"]')!.click();
    return count;
  });
  expect(changes).toBe(1);
  await expect(link(page)).toBeFocused();
  await expect(banner(page)).toHaveAttribute('hidden');
  expect(await stored(page)).toMatchObject({ analytics: false, marketing: false });
});

for (const from of ['first visit', 'footer link'] as const) {
  test(`the footer link on an open banner keeps unsaved settings (opened by: ${from})`, async ({ page }) => {
    if (from === 'footer link') await openFromLink(page);
    else {
      await holdMeasurement(page);
      await open(page, pathOf('page:home', 'en-GB'));
      await expect(banner(page)).toHaveClass(/is-open/);
      await slideOver(page);
    }
    await page.locator('[data-consent-toggle]').click();
    await page.locator('[data-consent-category="analytics"]').check();
    await link(page).focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#consent-title')).toBeFocused();
    await expect(page.locator('[data-consent-panel]')).toBeVisible();
    await expect(page.locator('[data-consent-category="analytics"]')).toBeChecked();
    await page.locator('[data-consent-action="save"]').click();
    await expect(banner(page)).toHaveAttribute('hidden');
    await expect(link(page)).toBeFocused();
    expect(await stored(page)).toMatchObject({ analytics: true, marketing: false });
  });
}

test('holding Enter on a decision does not open the banner again', async ({ page }) => {
  await openFromLink(page);
  await page.locator('[data-consent-action="reject"]').focus();
  // Held keys repeat: the later key presses reach the footer link, which has the focus by then.
  for (let i = 0; i < 4; i++) await page.keyboard.down('Enter');
  await page.keyboard.up('Enter');
  await expect(link(page)).toBeFocused();
  await expect(banner(page)).toHaveAttribute('hidden');
  await expect(banner(page)).not.toHaveClass(/is-open/);
  // A new press opens it as usual.
  await page.keyboard.press('Enter');
  await expect(page.locator('#consent-title')).toBeFocused();
});

test('focus that enters the closing banner goes back to the link', async ({ page }) => {
  await openFromLink(page);
  await slowSlide(page);
  await page.locator('[data-consent-action="reject"]').click();
  await expect(link(page)).toBeFocused();
  await page.locator('[data-consent-action="accept"]').focus();
  await expect(link(page)).toBeFocused();
  await expect(banner(page), 'the banner was still closing').not.toHaveAttribute('hidden');
  await expect(banner(page)).toHaveAttribute('hidden');
  await expect(link(page)).toBeFocused();
});

test('a second tap on the closing banner changes nothing @touch', async ({ page }) => {
  await openFromLink(page);
  const box = (await page.locator('[data-consent-action="reject"]').boundingBox())!;
  await slowSlide(page);
  const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
  await page.touchscreen.tap(x, y);
  await page.touchscreen.tap(x, y);
  await expect(banner(page), 'the second tap came while the banner was closing').not.toHaveAttribute('hidden');
  await expect(link(page)).toBeFocused();
  await expect(banner(page)).toHaveAttribute('hidden');
  await expect(link(page)).toBeFocused();
  expect(await stored(page)).toMatchObject({ analytics: false, marketing: false });
});

test('first visit: a second press on the closing banner opens no link and leaves the focus on the main content', async ({ page }) => {
  await holdMeasurement(page);
  await open(page, pathOf('page:home', 'en-GB'));
  await expect(banner(page)).toHaveClass(/is-open/);
  await slideOver(page);
  await slowSlide(page);
  const before = page.url();
  await page.locator('[data-consent-action="reject"]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main')).toBeFocused();
  // The banner slides down under a resting pointer, so the second press can meet the policy link.
  await banner(page).locator('a').evaluate((a: HTMLElement) => a.click());
  await expect(banner(page), 'the second press came while the banner was closing').not.toHaveAttribute('hidden');
  await expect(banner(page)).toHaveAttribute('hidden');
  expect(page.url()).toBe(before);
  await expect(page.locator('#main')).toBeFocused();
});
