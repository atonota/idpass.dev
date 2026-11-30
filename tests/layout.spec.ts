import { expect, test } from '@playwright/test';
import { ALL_PATHS, VIEWPORTS, open, overlappingControls, pageOverflow, ready, smallText } from './helpers';

// Mobile first: every page is accepted at 320 CSS px first, then the wider samples in order.
test.describe('layout at every acceptance width', () => {
  for (const path of ALL_PATHS) {
    test(`"${path || '/'}" has no page overflow, no small text and one h1`, async ({ page }) => {
      for (const vp of VIEWPORTS) {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        await open(page, path);
        expect(await pageOverflow(page), `horizontal overflow at ${vp.name}`).toBeLessThanOrEqual(0);
        expect(await smallText(page), `text below 14px at ${vp.name}`).toEqual([]);
        await expect(page.locator('h1'), `one h1 at ${vp.name}`).toHaveCount(1);
        expect(await overlappingControls(page), `overlapping controls at ${vp.name}`).toEqual([]);
      }
    });
  }

  test('landmarks, language and skip link order', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    for (const path of ALL_PATHS) {
      await open(page, path);
      await expect(page.locator('html')).toHaveAttribute('lang', 'tr');
      await expect(page.locator('header.site-header')).toHaveCount(1);
      await expect(page.locator('main#main')).toHaveCount(1);
      await expect(page.locator('footer.site-footer')).toHaveCount(1);
      await expect(page.getByRole('navigation', { name: 'Ana menü' })).toHaveCount(1);
      const first = await page.evaluate(() => {
        const el = document.querySelector<HTMLElement>('a[href], button, summary, [tabindex="0"]');
        return el?.className ?? '';
      });
      expect(first, `first focusable on "${path}"`).toContain('skip-link');
    }
  });
});

test.describe('enlarged text and short viewports', () => {
  const cases = [
    { width: 320, height: 568 },
    { width: 390, height: 844 },
    { width: 812, height: 375 },
    { width: 320, height: 480 },
  ];
  for (const path of ['', 'ozellikler/', 'nasil-calisir/', 'gelistiriciler/', 'yol-haritasi/', 'sss/']) {
    test(`"${path || '/'}" at 200% root font size keeps reflow`, async ({ page }) => {
      for (const vp of cases) {
        await page.setViewportSize(vp);
        await open(page, path);
        // A visitor's browser setting, not the site, enlarges the root size.
        await page.evaluate(() => {
          document.documentElement.style.fontSize = '200%';
        });
        await ready(page);
        expect(await pageOverflow(page), `overflow at ${vp.width}x${vp.height}`).toBeLessThanOrEqual(0);
        expect(await overlappingControls(page), `overlap at ${vp.width}x${vp.height}`).toEqual([]);
        const toggle = page.locator('button.menu-toggle');
        if (await toggle.isVisible()) {
          await toggle.click();
          expect(await pageOverflow(page), `overflow with menu open at ${vp.width}`).toBeLessThanOrEqual(0);
          expect(await overlappingControls(page), `overlap with menu open at ${vp.width}`).toEqual([]);
        }
      }
    });
  }
});
