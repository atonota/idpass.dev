import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { LOCALES } from '../src/i18n/locales.mjs';
import { PRODUCT_NAME } from '../src/site.config.mjs';
import { ROUTES, msg, open } from './helpers';

const logoState = (page: Page) =>
  page.locator('.hero-logo object').evaluate((el: HTMLObjectElement) => {
    const view = el.contentDocument?.defaultView as (Window & { logoDemo?: { state(): { playing: boolean; reduced: boolean } } }) | null;
    const state = view?.logoDemo?.state();
    return state ? { playing: state.playing, reduced: state.reduced } : null;
  });

const waitForLogo = (page: Page) => expect(page.locator('.logo-toggle')).toHaveAttribute('data-ready', 'true');

test.describe('moving logo on the home page', () => {
  for (const l of LOCALES) {
    test(`${l.code}: the pause button stops and restarts the motion with labels from the message file`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 568 });
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await open(page, l.prefix);
      await waitForLogo(page);
      const button = page.locator('.logo-toggle');
      await expect(button).toBeVisible();
      await expect(button).toHaveText(msg(l.code, 'logo.pause'));
      expect((await logoState(page))?.playing).toBe(true);
      await button.click();
      await expect(button).toHaveText(msg(l.code, 'logo.play'));
      expect((await logoState(page))?.playing).toBe(false);
      await button.click();
      await expect(button).toHaveText(msg(l.code, 'logo.pause'));
      expect((await logoState(page))?.playing).toBe(true);
    });
  }

  test('reduced motion starts paused', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, 'de');
    await waitForLogo(page);
    await expect(page.locator('.logo-toggle')).toHaveText(msg('de-DE', 'logo.play'));
    const state = await logoState(page);
    expect(state?.reduced).toBe(true);
    expect(state?.playing).toBe(false);
  });

  test('the logo sits on the navy ground, has a name and is not a Tab stop', async ({ page }) => {
    await open(page, 'en-gb');
    await waitForLogo(page);
    const object = page.locator('.hero-logo object');
    await expect(object).toHaveAttribute('tabindex', '-1');
    await expect(object).toHaveAttribute('role', 'img');
    await expect(object).toHaveAttribute('aria-label', msg('en-GB', 'logo.name').replace('{product}', PRODUCT_NAME));
    const ground = await page.evaluate(() => getComputedStyle(document.querySelector('.hero-logo')!).backgroundColor);
    expect(ground).toBe('rgb(20, 24, 41)');
  });

  test('only the three home pages load the logo file', async ({ page }) => {
    test.skip(test.info().project.name !== 'chromium', 'Request check, one engine is enough.');
    const seen = new Map<string, number>();
    page.on('request', (r) => {
      if (r.url().includes('idp-pass-logo.svg')) seen.set(page.url(), (seen.get(page.url()) ?? 0) + 1);
    });
    for (const route of ROUTES.filter((r) => r.locale === 'en-GB')) {
      await open(page, route.path);
      if (route.key === 'page:home') await waitForLogo(page);
      const count = await page.evaluate(() => performance.getEntriesByType('resource').filter((e) => e.name.includes('idp-pass-logo.svg')).length);
      expect(count, route.path).toBe(route.key === 'page:home' ? 1 : 0);
    }
  });

  test('the published logo is byte-identical to the brand file', async ({ request }) => {
    // SHA-256 of idp-pass-logo.svg from the logo work (30 Nov 2026). The file is never edited by hand.
    const expected = 'd3eeb6f5310df315c5c6a4acc62817196efbed3cef5a827b0c3948bca88f4b22';
    const local = readFileSync(new URL('../public/brand/idp-pass-logo.svg', import.meta.url));
    expect(createHash('sha256').update(local).digest('hex')).toBe(expected);
    const served = await (await request.get('brand/idp-pass-logo.svg')).body();
    expect(createHash('sha256').update(served).digest('hex')).toBe(expected);
  });
});
