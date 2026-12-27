import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { ALL_PATHS, SAMPLE_PATHS, open, pathOf } from './helpers';
import { FORM_ON, FORM_ONLY } from './form-state';

// Automated rules cover part of WCAG 2.2 AA only. A pass here is not a full conformance claim.
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];

async function violations(page: Page) {
  // Contrast is checked on the settled page: blocks still rising in (reveal on entering the view) are
  // shown at once and their fade is allowed to finish, so axe never measures a half-faded colour.
  await page.evaluate(async () => {
    document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-in'));
    await new Promise((r) => requestAnimationFrame(r));
    await Promise.all(document.getAnimations().filter((a) => !(a as any).timeline || (a as any).timeline === document.timeline).map((a) => a.finished.catch(() => undefined)));
  });
  const result = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  // Contrast failures carry the measured colours so the cause is visible in the report.
  const detail = (n: any) => {
    const data = n.any?.[0]?.data;
    return data?.fgColor ? `${n.target.join(' ')} [${data.fgColor} on ${data.bgColor} = ${data.contrastRatio}]` : n.target.join(' ');
  };
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map(detail).slice(0, 4).join(' | ')}`);
}

for (const scheme of ['light', 'dark'] as const) {
  test.describe(`axe in the ${scheme} scheme`, () => {
    // Chromium checks every page; WebKit checks the template sample.
    for (const path of [...ALL_PATHS, 'de/gibt-es-nicht']) {
      test(`"${path}" has no violations`, async ({ page }, info) => {
        test.skip(info.project.name === 'webkit' && !SAMPLE_PATHS.includes(path), 'WebKit runs the template sample.');
        await page.emulateMedia({ colorScheme: scheme });
        const sizes = SAMPLE_PATHS.includes(path) ? [{ width: 320, height: 568 }, { width: 1366, height: 900 }] : [{ width: 320, height: 568 }];
        for (const size of sizes) {
          await page.setViewportSize(size);
          if (path === 'de/gibt-es-nicht') await page.goto(path);
          else await open(page, path);
          expect(await violations(page), `${scheme} ${size.width}`).toEqual([]);
        }
      });
    }

    test('open menus and open answers have no violations', async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.setViewportSize({ width: 320, height: 568 });
      await open(page, pathOf('product:idp-pass', 'de-DE'));
      await page.locator('button.menu-toggle').click();
      for (const trigger of await page.locator('.nav-trigger').all()) await trigger.click();
      // The open menu puts the scrim over the page (a click there would close the menu), so the answers
      // open through their element while the menus stay open.
      await page.locator('main details').evaluateAll((els) => els.forEach((el) => ((el as HTMLDetailsElement).open = true)));
      expect(await violations(page)).toEqual([]);
    });

    test('form errors have no violations', { tag: '@form' }, async ({ page }) => {
      test.skip(!FORM_ON, FORM_ONLY);
      await page.emulateMedia({ colorScheme: scheme });
      await page.setViewportSize({ width: 320, height: 568 });
      await open(page, pathOf('page:contact', 'de-DE'));
      await page.locator('form[data-form] button[type="submit"]').click();
      await expect(page.locator('.error-summary')).toBeVisible();
      expect(await violations(page)).toEqual([]);
    });
  });
}
