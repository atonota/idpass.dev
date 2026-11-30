import { expect, test, type Page } from '@playwright/test';
import { ALL_PATHS, open, standaloneControls } from './helpers';

async function expectHitAreas(page: Page, coarse: boolean, where: string) {
  const isCoarse = await page.evaluate(() => matchMedia('(any-pointer: coarse)').matches);
  expect(isCoarse, 'any-pointer: coarse profile').toBe(coarse);
  const min = coarse ? 48 : 44;
  const rows = await standaloneControls(page);
  expect(rows.length, `measured controls on ${where}`).toBeGreaterThan(3);
  const small = rows.filter((r) => r.w < min - 0.5 || r.h < min - 0.5).map((r) => `${r.name} ${r.w.toFixed(0)}x${r.h.toFixed(0)}`);
  expect(small, `hit area below ${min} CSS px on ${where}`).toEqual([]);
}

test.describe('touch and click targets', () => {
  for (const width of [320, 1366]) {
    test(`standalone controls keep 44 px with a fine pointer at ${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const path of ALL_PATHS) {
        await open(page, path);
        const toggle = page.locator('button.menu-toggle');
        if (await toggle.isVisible()) await toggle.click();
        for (const summary of await page.locator('main details > summary').all()) await summary.click();
        await expectHitAreas(page, false, `"${path}" at ${width}`);
      }
    });
  }

  test('standalone controls keep 48 px with a coarse pointer @touch', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Needs the iPhone 13 touch profile.');
    for (const path of ALL_PATHS) {
      await open(page, path);
      await page.locator('button.menu-toggle').tap();
      await expect(page.locator('#site-menu')).toBeVisible();
      await expectHitAreas(page, true, `"${path}" on iPhone 13`);
    }
  });

  test('menu and logo controls work by touch @touch', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Needs the iPhone 13 touch profile.');
    await open(page, '');
    const toggle = page.locator('button.menu-toggle');
    await toggle.tap();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await toggle.tap();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    const logo = page.locator('.logo-toggle');
    await expect(logo).toHaveAttribute('data-ready', 'true');
    const before = await logo.textContent();
    await logo.tap();
    await expect(logo).not.toHaveText(before ?? '');
  });
});
