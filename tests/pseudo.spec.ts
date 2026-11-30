import { expect, test } from '@playwright/test';
import { SAMPLE_PATHS, open, overflowingBoxes, overlappingControls, pageOverflow } from './helpers';

// Runs against the pseudo-localised build (npm run build:pseudo, then playwright -c playwright.pseudo.config.ts).
for (const path of SAMPLE_PATHS) {
  test(`"${path}" holds 40 percent longer accented strings`, async ({ page }) => {
    for (const width of [320, 375, 768, 1366]) {
      await page.setViewportSize({ width, height: 800 });
      await open(page, path);
      await expect(page.locator('a.skip-link')).toHaveText(/ẍ/);
      const toggle = page.locator('button.menu-toggle');
      if (await toggle.isVisible()) {
        await toggle.click();
        for (const trigger of await page.locator('.nav-trigger').all()) await trigger.click();
      }
      expect(await pageOverflow(page), `page overflow at ${width}`).toBeLessThanOrEqual(0);
      expect(await overflowingBoxes(page), `clipped or overflowing text at ${width}`).toEqual([]);
      expect(await overlappingControls(page), `overlapping controls at ${width}`).toEqual([]);
    }
  });
}
