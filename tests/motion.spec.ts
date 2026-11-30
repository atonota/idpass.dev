import { expect, test, type Page } from '@playwright/test';
import { open, pathOf } from './helpers';

/** Longest transition or animation on any element, in milliseconds. */
async function longestMotion(page: Page) {
  return page.evaluate(() => {
    const ms = (value: string) => Math.max(0, ...value.split(',').map((v) => (v.trim().endsWith('ms') ? parseFloat(v) : parseFloat(v) * 1000)));
    let worst = { ms: 0, where: '' };
    for (const el of Array.from(document.querySelectorAll('*'))) {
      const style = getComputedStyle(el);
      const transition = style.transitionProperty === 'none' ? 0 : ms(style.transitionDuration);
      const animation = style.animationName === 'none' ? 0 : ms(style.animationDuration);
      const value = Math.max(transition, animation);
      if (value > worst.ms) worst = { ms: value, where: `${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}` };
    }
    return worst;
  });
}

const PAGES = ['page:home', 'product:idp-pass', 'page:contact'].map((k) => pathOf(k, 'de-DE'));

test.describe('motion contract', () => {
  test('reduced motion leaves no transition longer than 1 ms', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const width of [320, 1366]) {
      await page.setViewportSize({ width, height: 800 });
      for (const path of PAGES) {
        await open(page, path);
        const toggle = page.locator('button.menu-toggle');
        if (await toggle.isVisible()) await toggle.click();
        const worst = await longestMotion(page);
        expect(worst.ms, `longest motion on "${path}" at ${width}: ${worst.where}`).toBeLessThanOrEqual(1);
      }
    }
  });

  test('without the preference, transitions use the shared tokens only', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    for (const path of PAGES) {
      await open(page, path);
      const found = await page.evaluate(() => {
        const allowed = new Set(['0s', '0.16s', '0.24s']);
        const curve = 'cubic-bezier(0.65, 0, 0.35, 1)';
        const bad: string[] = [];
        for (const el of Array.from(document.querySelectorAll('*'))) {
          const style = getComputedStyle(el);
          const durations = style.transitionDuration.split(',').map((d) => d.trim());
          if (style.transitionProperty === 'none' || durations.every((d) => d === '0s')) continue;
          const curves = style.transitionTimingFunction.split(/,(?![^(]*\))/).map((c) => c.trim());
          if (!durations.every((d) => allowed.has(d)) || !curves.every((c) => c === curve)) {
            bad.push(`${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]} ${style.transitionDuration} ${style.transitionTimingFunction}`);
          }
        }
        return bad;
      });
      expect(found, path).toEqual([]);
    }
  });
});
