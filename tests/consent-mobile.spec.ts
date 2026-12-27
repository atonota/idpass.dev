import { expect, test, type Page } from '@playwright/test';
import { NO_CONSENT } from '../playwright.config';
import { expectBannerHeight, holdMeasurement, open, pathOf } from './helpers';

// Consent banner on phones (owner's screenshots, iPhone Safari, 1 December 2026): the banner must fit
// the part of the screen the browser really shows, its answers always fully visible and usable, its
// text part scrolling inside it (with 200 % text the whole banner scrolls). 390x664 and 320x568 are phone screens minus Safari's bars.

test.use({ storageState: NO_CONSENT });

const SIZES = [
  { width: 390, height: 664 },
  { width: 320, height: 568 },
];

async function expectAnswersInView(page: Page, height: number, where: string) {
  const banner = page.locator('[data-consent-banner]');
  await expect(banner).toBeVisible();
  // Measure the banner at rest, after it has slid in.
  await banner.evaluate((el) => Promise.all(el.getAnimations().map((a) => a.finished.catch(() => undefined))));
  await expect.poll(() => banner.evaluate((el) => getComputedStyle(el).transform)).toBe('none');
  const box = (await banner.boundingBox())!;
  // At most 45 % of the view, or more where the answers would leave the text less than 8rem.
  await expectBannerHeight(page, height, where);
  expect(box.height, `${where}: banner at least 30 % of the view`).toBeGreaterThanOrEqual(height * 0.3 - 1);
  expect(box.y + box.height, `${where}: banner ends at the view's bottom`).toBeLessThanOrEqual(height + 0.5);
  for (const button of await banner.locator('.consent-actions button').all()) {
    const b = (await button.boundingBox())!;
    expect(b.y, `${where}: button top in view`).toBeGreaterThanOrEqual(box.y - 0.5);
    expect(b.y + b.height, `${where}: button bottom in view`).toBeLessThanOrEqual(height + 0.5);
    expect(b.x).toBeGreaterThanOrEqual(-0.5);
  }
}

for (const size of SIZES) {
  test(`${size.width}x${size.height}: the banner answers are fully visible, also with the settings open`, async ({ page }) => {
    await page.setViewportSize(size);
    await open(page, pathOf('page:home', 'tr-TR'));
    await expectAnswersInView(page, size.height, 'closed settings');
    await page.locator('[data-consent-toggle]').click();
    await expect(page.locator('[data-consent-panel]')).toBeVisible();
    await expectAnswersInView(page, size.height, 'open settings');
    // The text part scrolls inside the banner; the save button is reachable there.
    const body = page.locator('.consent-body');
    expect(await body.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(true);
    await page.locator('[data-consent-action="save"]').scrollIntoViewIfNeeded();
    await expect(page.locator('[data-consent-action="save"]')).toBeInViewport();
    await page.locator('[data-consent-action="reject"]').click();
    await expect(page.locator('[data-consent-banner]')).toBeHidden();
  });

  test(`${size.width}x${size.height} at 200 % text: the whole banner scrolls, every answer comes into view whole`, async ({ page }) => {
    await page.setViewportSize(size);
    await open(page, pathOf('page:home', 'de-DE'));
    await page.addStyleTag({ content: 'html { font-size: 200% !important; }' });
    // These screens cannot hold the answers and 8rem of text at once. Pinned answers used to hide the
    // text here, so the banner now scrolls as one piece and its text part does not scroll on its own.
    const banner = page.locator('[data-consent-banner]');
    await expect(banner).toHaveClass(/is-open/);
    await expect.poll(() => banner.evaluate((el) => el.scrollHeight > el.clientHeight && getComputedStyle(el).overflowY === 'auto')).toBe(true);
    await expectBannerHeight(page, size.height, '200 %');
    for (const button of await banner.locator('.consent-actions button').all()) {
      await button.scrollIntoViewIfNeeded();
      await expect(button).toBeInViewport({ ratio: 0.97 });
      await button.click({ trial: true });
    }
    // No answer is cut: every button shows its whole label.
    expect(await page.locator('.consent-actions button').evaluateAll((els) => els.filter((b) => b.scrollWidth > b.clientWidth + 1).length)).toBe(0);
    expect(await page.locator('.consent-body').evaluate((el) => getComputedStyle(el).overflowY)).toBe('visible');
    const small = await page.locator('[data-consent-banner] :is(p, h2, button, a, span)').evaluateAll((els) => els.filter((e) => parseFloat(getComputedStyle(e).fontSize) < 14).length);
    expect(small).toBe(0);
  });
}

test('iPhone profile: the banner answers are visible and can be tapped @touch', async ({ page }) => {
  // "Accept all" loads Tag Manager; the test answers that request itself.
  await holdMeasurement(page);
  await open(page, pathOf('page:home', 'en-GB'));
  const height = await page.evaluate(() => window.innerHeight);
  await expectAnswersInView(page, height, 'iPhone');
  await page.locator('[data-consent-action="accept"]').tap();
  await expect(page.locator('[data-consent-banner]')).toBeHidden();
});
