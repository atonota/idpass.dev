import { expect, test } from '@playwright/test';
import { NO_CONSENT } from '../playwright.config';
import { focusIndicatorProblem, msg, open, pathOf, tabKey } from './helpers';

// Findability (bulunabilirlik package): the consent banner comes after the main content in the HTML, so
// crawlers and screen readers meet the page first. While the banner is shown, a second skip link at the
// top of the page leads keyboard users to it.

test.use({ storageState: NO_CONSENT });

test('the banner comes after the main content; while it is shown a skip link leads to it', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, pathOf('page:home', 'de-DE'));
  const after = await page.evaluate(() => {
    const main = document.querySelector('main')!;
    const banner = document.querySelector('[data-consent-banner]')!;
    return Boolean(main.compareDocumentPosition(banner) & Node.DOCUMENT_POSITION_FOLLOWING);
  });
  expect(after).toBe(true);
  await expect(page.getByRole('region', { name: msg('de-DE', 'consent.title') })).toBeVisible();
  const skip = page.locator('[data-consent-skip]');
  await expect(skip).toHaveText(msg('de-DE', 'consent.skip'));
  // The second skip link follows the skip-to-content link in the tab order.
  await page.keyboard.press(tabKey(browserName));
  await page.keyboard.press(tabKey(browserName));
  await expect(skip).toBeFocused();
  expect(await focusIndicatorProblem(page)).toBe('');
  await page.keyboard.press('Enter');
  await expect(page.locator('#consent-title')).toBeFocused();
  await page.getByRole('button', { name: msg('de-DE', 'consent.reject') }).click();
  await expect(skip).toBeHidden();
});

test('without a stored choice the HTML puts the banner after </main> and hides the skip link until a script shows it', async ({ request }) => {
  const html = await (await request.get(pathOf('page:home', 'de-DE'))).text();
  expect(html.indexOf('data-consent-banner')).toBeGreaterThan(html.indexOf('</main>'));
  expect(html).toMatch(/<a class="consent-skip" href="#consent-title" data-consent-skip hidden>/);
});
