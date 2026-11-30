import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { ALL_PATHS, open } from './helpers';

// Automated rules cover part of WCAG 2.2 AA only. A pass here is not a full conformance claim.
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

async function violations(page: Page) {
  const result = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(' ')).slice(0, 4).join(' | ')}`);
}

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`axe in ${scheme} scheme`, () => {
    for (const path of [...ALL_PATHS, 'bu-sayfa-yok/']) {
      test(`"${path || '/'}" has no violations at 320 and 1366`, async ({ page }) => {
        await page.emulateMedia({ colorScheme: scheme });
        for (const size of [
          { width: 320, height: 568 },
          { width: 1366, height: 900 },
        ]) {
          await page.setViewportSize(size);
          if (path === 'bu-sayfa-yok/') {
            await page.goto(path);
            await page.waitForLoadState('load');
          } else {
            await open(page, path);
          }
          expect(await violations(page), `${scheme} ${size.width}`).toEqual([]);
        }
      });
    }

    test('open menu and open answers have no violations', async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.setViewportSize({ width: 320, height: 568 });
      await open(page, 'sss/');
      await page.locator('button.menu-toggle').click();
      for (const summary of await page.locator('details > summary').all()) await summary.click();
      expect(await violations(page)).toEqual([]);
    });

    test('forced theme attribute matches the scheme', async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.addInitScript(
        ([key, value]) => {
          try {
            localStorage.setItem(key, value);
          } catch {
            /* storage can be blocked; the page must still work */
          }
        },
        ['idpass-theme', scheme],
      );
      await open(page, '');
      await expect(page.locator('html')).toHaveAttribute('data-theme', scheme);
      expect(await violations(page)).toEqual([]);
    });
  });
}
