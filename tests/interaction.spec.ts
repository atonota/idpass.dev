import { expect, test, type Page } from '@playwright/test';
import { NAV_GROUPS, groupPages } from '../src/data/pages.mjs';
import { focusIndicatorProblem, open } from './helpers';

const kbd = (page: Page) => page.evaluate(() => document.documentElement.hasAttribute('data-kbd'));

test.describe('focus mode', () => {
  test('starts off, Tab turns it on, pointer turns it off', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, '');
    expect(await kbd(page)).toBe(false);
    // Arrow keys, Escape and typing never turn the mode on.
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');
    await page.keyboard.press('a');
    expect(await kbd(page)).toBe(false);
    await page.keyboard.press('Tab');
    expect(await kbd(page)).toBe(true);
    await page.mouse.click(5, 300);
    expect(await kbd(page)).toBe(false);
    // Shift+Tab turns it on as well.
    await page.keyboard.press('Shift+Tab');
    expect(await kbd(page)).toBe(true);
  });

  test('a clicked control shows no indicator while the mode is off', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, 'sss/');
    await page.locator('details > summary').first().click();
    expect(await kbd(page)).toBe(false);
    const shadow = await page.locator('details > summary').first().evaluate((el) => getComputedStyle(el).boxShadow);
    expect(shadow === 'none' || !/inset/.test(shadow) || /rgba\(0, 0, 0, 0\)/.test(shadow)).toBe(true);
  });

  for (const size of [
    { width: 320, height: 568 },
    { width: 1366, height: 900 },
  ]) {
    test(`every Tab stop shows one non-enclosing indicator at ${size.width}`, async ({ page }) => {
      await page.setViewportSize(size);
      for (const path of ['', 'ozellikler/', 'nasil-calisir/', 'sss/', 'belgeler/']) {
        await open(page, path);
        const toggle = page.locator('button.menu-toggle');
        if (await toggle.isVisible()) {
          // Open the menu so its links are part of the walk, then start again from the top.
          await toggle.click();
          await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
        }
        await page.mouse.move(0, 0);
        const problems: string[] = [];
        let stops = 0;
        for (let i = 0; i < 150; i += 1) {
          await page.keyboard.press('Tab');
          const seen = await page.evaluate(() => {
            const el = document.activeElement as HTMLElement | null;
            if (!el || el === document.body) return 'end';
            if (el.dataset.walked) return 'end';
            el.dataset.walked = '1';
            return 'new';
          });
          if (seen === 'end') break;
          stops += 1;
          const problem = await focusIndicatorProblem(page);
          if (problem) problems.push(problem);
        }
        expect(stops, `tab stops on "${path}"`).toBeGreaterThan(5);
        expect(problems, `indicator problems on "${path}"`).toEqual([]);
      }
    });
  }

  test('skip link is first, visible on focus and moves to main', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, 'ozellikler/');
    await page.keyboard.press('Tab');
    const skip = page.locator('a.skip-link');
    await expect(skip).toBeFocused();
    await expect(skip).toHaveText('İçeriğe geç');
    const box = await skip.boundingBox();
    expect(box && box.width > 40 && box.height >= 44 && box.y >= 0).toBe(true);
    await page.keyboard.press('Enter');
    await expect(page.locator('main#main')).toBeFocused();
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('main'))).toBe(true);
  });
});

test.describe('menu disclosure', () => {
  test('Enter and Space open, Escape closes and returns focus, state updates at once', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, '');
    const toggle = page.locator('button.menu-toggle');
    const panel = page.locator('#site-menu');
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAccessibleName('Menü');
    await expect(toggle).toHaveAttribute('aria-controls', 'site-menu');
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await expect(panel).toBeHidden();
    await toggle.focus();
    await page.keyboard.press('Enter');
    expect(await toggle.getAttribute('aria-expanded')).toBe('true');
    await expect(panel).toBeVisible();
    await page.keyboard.press('Escape');
    expect(await toggle.getAttribute('aria-expanded')).toBe('false');
    await expect(toggle).toBeFocused();
    await expect(panel).toBeHidden();
    await page.keyboard.press('Space');
    expect(await toggle.getAttribute('aria-expanded')).toBe('true');
    // Escape from inside the panel also closes it and returns focus to the button.
    await page.keyboard.press('Tab');
    expect(await page.evaluate(() => !!document.activeElement?.closest('#site-menu'))).toBe(true);
    await page.keyboard.press('Escape');
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  test('the panel shows both audience groups as labelled lists', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, '');
    await page.locator('button.menu-toggle').click();
    const nav = page.getByRole('navigation', { name: 'Ana menü' });
    for (const group of NAV_GROUPS) {
      const list = nav.getByRole('list', { name: group.label });
      await expect(list).toBeVisible();
      for (const p of groupPages(group.id)) await expect(list.getByRole('link', { name: p.title, exact: true })).toBeVisible();
    }
    await expect(nav.getByRole('link', { name: /corecore\.dev/ })).toBeVisible();
  });

  test('wide screens show the menu without the button', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, '');
    await expect(page.locator('button.menu-toggle')).toBeHidden();
    await expect(page.locator('#site-menu')).toBeVisible();
    await expect(page.getByRole('navigation', { name: 'Ana menü' }).getByRole('link', { name: 'Yol haritası' })).toBeVisible();
  });

  test('current page is marked in the menu', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, 'guvenlik/');
    await expect(page.getByRole('navigation', { name: 'Ana menü' }).getByRole('link', { name: 'Güvenlik' })).toHaveAttribute('aria-current', 'page');
  });
});

test.describe('answers in <details>', () => {
  test('SSS has at least eight answers that open and close by keyboard', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await open(page, 'sss/');
    const items = page.locator('main details');
    expect(await items.count()).toBeGreaterThanOrEqual(8);
    const first = items.first();
    await first.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(first).toHaveJSProperty('open', true);
    await page.keyboard.press('Space');
    await expect(first).toHaveJSProperty('open', false);
  });
});

test.describe('theme button', () => {
  test('cycles auto, light, dark and remembers the choice', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, '');
    const button = page.locator('button.theme-toggle');
    const html = page.locator('html');
    await expect(html).not.toHaveAttribute('data-theme', /.+/);
    await expect(button).toHaveAccessibleName('Açık temaya geç');
    await button.click();
    await expect(html).toHaveAttribute('data-theme', 'light');
    await expect(button).toHaveAccessibleName('Koyu temaya geç');
    await button.click();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await expect(button).toHaveAccessibleName('Sistem temasına geç');
    await page.reload();
    await expect(html).toHaveAttribute('data-theme', 'dark');
    await page.locator('button.theme-toggle').click();
    await expect(html).not.toHaveAttribute('data-theme', /.+/);
    expect(await page.evaluate(() => localStorage.getItem('idpass-theme'))).toBeNull();
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('menu is open, script-only controls are hidden, logo rests as a picture', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, '');
    await expect(page.locator('button.menu-toggle')).toBeHidden();
    await expect(page.locator('button.theme-toggle')).toBeHidden();
    await expect(page.getByRole('navigation', { name: 'Ana menü' }).getByRole('link', { name: 'Özellikler' })).toBeVisible();
    await expect(page.locator('.hero-logo object')).toHaveCount(0);
    const img = page.locator('.hero-logo img');
    await expect(img).toBeVisible();
    expect(await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    await expect(page.locator('.logo-toggle')).toBeHidden();
  });

  test('SSS answers still open', async ({ page }) => {
    await open(page, 'sss/');
    await page.locator('main details > summary').first().click();
    await expect(page.locator('main details').first()).toHaveJSProperty('open', true);
  });
});
