import { expect, test, type Page } from '@playwright/test';
import { ALL_PATHS, SAMPLE_PATHS, open, standaloneControls } from './helpers';

async function openEverything(page: Page) {
  const toggle = page.locator('button.menu-toggle');
  if (await toggle.isVisible()) await toggle.click();
  for (const trigger of await page.locator('.nav-trigger').all()) if (await trigger.isVisible()) await trigger.click();
  // The open menu puts the scrim over the page, so the answers open through their element.
  await page.locator('main details').evaluateAll((els) => els.forEach((el) => ((el as HTMLDetailsElement).open = true)));
}

async function expectHitAreas(page: Page, coarse: boolean, where: string) {
  expect(await page.evaluate(() => matchMedia('(any-pointer: coarse)').matches), 'any-pointer: coarse profile').toBe(coarse);
  const min = coarse ? 48 : 44;
  const rows = await standaloneControls(page);
  expect(rows.length, `measured controls on ${where}`).toBeGreaterThan(3);
  const small = rows.filter((r) => r.w < min - 0.5 || r.h < min - 0.5).map((r) => `${r.name} ${r.w.toFixed(0)}x${r.h.toFixed(0)}`);
  expect(small, `hit area below ${min} CSS px on ${where}`).toEqual([]);
}

test.describe('touch and click targets', () => {
  test('standalone controls keep 44 px with a fine pointer at 320 on every page', async ({ page }, info) => {
    await page.setViewportSize({ width: 320, height: 900 });
    const paths = info.project.name === 'chromium' ? ALL_PATHS : SAMPLE_PATHS;
    for (const path of paths) {
      await open(page, path);
      await openEverything(page);
      await expectHitAreas(page, false, `"${path}" at 320`);
    }
  });

  test('standalone controls keep 44 px with a fine pointer at 1366', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    for (const path of SAMPLE_PATHS) {
      await open(page, path);
      await expectHitAreas(page, false, `"${path}" at 1366`);
    }
  });

  test('standalone controls keep 48 px with a coarse pointer @touch', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Needs the iPhone 13 touch profile.');
    for (const path of SAMPLE_PATHS) {
      await open(page, path);
      await page.locator('button.menu-toggle').tap();
      await expect(page.locator('#site-menu')).toBeVisible();
      await expectHitAreas(page, true, `"${path}" on iPhone 13`);
    }
  });

  test('menu, submenu and logo controls work by touch @touch', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'Needs the iPhone 13 touch profile.');
    await open(page, 'de');
    const toggle = page.locator('button.menu-toggle');
    await toggle.tap();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const trigger = page.locator('.nav-trigger').first();
    await trigger.tap();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await toggle.tap();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    const logo = page.locator('.logo-toggle');
    await expect(logo).toHaveAttribute('data-ready', 'true');
    const before = await logo.textContent();
    await logo.tap();
    await expect(logo).not.toHaveText(before ?? '');
  });
});
