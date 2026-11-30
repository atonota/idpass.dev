import { expect, test, type Page } from '@playwright/test';
import { open } from './helpers';

type DemoState = { playing: boolean; reduced: boolean } | null;

const logoState = (page: Page) =>
  page.locator('.hero-logo object').evaluate((el: HTMLObjectElement) => {
    const view = el.contentDocument?.defaultView as (Window & { logoDemo?: { state(): { playing: boolean; reduced: boolean } } }) | null;
    const state = view?.logoDemo?.state();
    return state ? { playing: state.playing, reduced: state.reduced } : null;
  }) as Promise<DemoState>;

async function waitForLogo(page: Page) {
  await expect(page.locator('.logo-toggle')).toHaveAttribute('data-ready', 'true');
}

test.describe('moving logo in the home hero', () => {
  test('pause button stops and restarts the motion', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await open(page, '');
    await waitForLogo(page);
    const button = page.locator('.logo-toggle');
    await expect(button).toBeVisible();
    await expect(button).toHaveText('Logoyu durdur');
    expect((await logoState(page))?.playing).toBe(true);
    await button.click();
    await expect(button).toHaveText('Logoyu oynat');
    expect((await logoState(page))?.playing).toBe(false);
    await button.click();
    await expect(button).toHaveText('Logoyu durdur');
    expect((await logoState(page))?.playing).toBe(true);
  });

  test('reduced motion starts paused', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, '');
    await waitForLogo(page);
    await expect(page.locator('.logo-toggle')).toHaveText('Logoyu oynat');
    const state = await logoState(page);
    expect(state?.reduced).toBe(true);
    expect(state?.playing).toBe(false);
  });

  test('the logo sits on the navy ground and is not a tab stop', async ({ page }) => {
    await open(page, '');
    const object = page.locator('.hero-logo object');
    await expect(object).toHaveAttribute('tabindex', '-1');
    await expect(object).toHaveAttribute('role', 'img');
    await expect(object).toHaveAttribute('aria-label', 'idp pass logosu');
    const [ground, token] = await page.evaluate(() => [
      getComputedStyle(document.querySelector('.hero-logo')!).backgroundColor,
      getComputedStyle(document.documentElement).getPropertyValue('--c-logo-ground').trim(),
    ]);
    expect(ground).toBe('rgb(20, 24, 41)');
    expect(token).toBe('#141829');
  });

  test('inner pages use the text wordmark and never load the logo file', async ({ page }) => {
    const logoRequests: string[] = [];
    page.on('request', (r) => {
      if (r.url().includes('idp-pass-logo.svg')) logoRequests.push(r.url());
    });
    for (const path of ['ozellikler/', 'gelistiriciler/', 'sss/']) await open(page, path);
    expect(logoRequests).toEqual([]);
    await expect(page.locator('a.wordmark')).toHaveAccessibleName('idp pass ana sayfa');
  });
});
