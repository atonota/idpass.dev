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

/** Colours at the four inner corners of the logo box (outside the letters), read from a screenshot. */
async function cornerColours(page: Page) {
  const box = (await page.locator('.hero-logo object').boundingBox())!;
  const png = await page.screenshot({ clip: { x: box.x, y: box.y, width: box.width, height: box.height } });
  return page.evaluate(async (b64) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = img.width;
    canvas.height = img.height;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(img, 0, 0);
    const at = (x: number, y: number) => Array.from(ctx.getImageData(x, y, 1, 1).data.slice(0, 3));
    const w = img.width;
    const h = img.height;
    return [at(4, 4), at(w - 5, 4), at(4, h - 5), at(w - 5, h - 5)];
  }, png.toString('base64'));
}

async function expectNavyAroundLetters(page: Page, where: string) {
  const ground = await page.evaluate(() => getComputedStyle(document.querySelector('.hero-logo')!).backgroundColor);
  const [r, g, b] = ground.match(/\d+/g)!.map(Number);
  for (const [i, c] of (await cornerColours(page)).entries()) {
    const off = Math.max(Math.abs(c[0] - r), Math.abs(c[1] - g), Math.abs(c[2] - b));
    expect(off, `${where}: corner ${i + 1} is rgb(${c.join(', ')}), hero ground is ${ground}`).toBeLessThanOrEqual(3);
  }
}

test.describe('the logo box is see-through in every theme', () => {
  const cases = [
    { name: 'light', scheme: 'light' as const, stored: null },
    { name: 'dark', scheme: 'dark' as const, stored: null },
    { name: 'stored dark theme', scheme: 'light' as const, stored: 'dark' },
  ];
  for (const c of cases) {
    for (const motion of ['no-preference', 'reduce'] as const) {
      test(`${c.name}, motion ${motion}: no backdrop behind the logo, playing and paused`, async ({ page }) => {
        await page.setViewportSize({ width: 1366, height: 900 });
        await page.emulateMedia({ colorScheme: c.scheme, reducedMotion: motion });
        if (c.stored) await page.addInitScript((value) => localStorage.setItem('idpass-theme', value), c.stored);
        await open(page, 'de');
        await waitForLogo(page);
        await expectNavyAroundLetters(page, `${c.name} ${motion} first state`);
        await page.locator('.logo-toggle').click();
        await expectNavyAroundLetters(page, `${c.name} ${motion} after toggle`);
      });
    }
  }
});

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

  test('every page loads the official logo file once', async ({ page }) => {
    test.skip(test.info().project.name !== 'chromium', 'Request check, one engine is enough.');
    // RENK-IDPASS.md section 4: the header logo is the official file on every page. The picture and its
    // live copy share one address, so the browser fetches the file once.
    for (const route of ROUTES.filter((r) => r.locale === 'en-GB').slice(0, 12)) {
      await open(page, route.path);
      await expect(page.locator('header [data-logo-mark]')).toHaveAttribute('data-state', /^(playing|rest)$/);
      const names = await page.evaluate(() => performance.getEntriesByType('resource').map((e) => e.name).filter((n) => n.includes('idp-pass-logo.svg')));
      expect(new Set(names).size, route.path).toBe(1);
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
