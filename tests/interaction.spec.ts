import { expect, test, type Page } from '@playwright/test';
import { LOCALES } from '../src/i18n/locales.mjs';
import { SITE_BASE } from '../src/site.config.mjs';
import { focusIndicatorProblem, msg, open, pathOf, routeOf, tabKey } from './helpers';

const kbd = (page: Page) => page.evaluate(() => document.documentElement.hasAttribute('data-kbd'));

test.describe('focus mode', () => {
  test('starts off, Tab turns it on, pointer turns it off', async ({ page, browserName }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, 'de');
    expect(await kbd(page)).toBe(false);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Escape');
    await page.keyboard.press('a');
    expect(await kbd(page)).toBe(false);
    await page.keyboard.press(tabKey(browserName));
    expect(await kbd(page)).toBe(true);
    await page.mouse.click(5, 400);
    expect(await kbd(page)).toBe(false);
    await page.keyboard.press(tabKey(browserName, true));
    expect(await kbd(page)).toBe(true);
  });

  test('a clicked control shows no indicator while the mode is off', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, pathOf('product:idp-pass', 'de-DE'));
    await page.locator('main details > summary').first().click();
    expect(await kbd(page)).toBe(false);
    const shadow = await page.locator('main details > summary').first().evaluate((el) => getComputedStyle(el).boxShadow);
    expect(shadow === 'none' || !/inset/.test(shadow)).toBe(true);
  });

  for (const size of [
    { width: 320, height: 568 },
    { width: 1366, height: 900 },
  ]) {
    test(`every Tab stop shows one non-enclosing indicator at ${size.width}`, async ({ page, browserName }) => {
      await page.setViewportSize(size);
      const paths = ['page:home', 'product:idp-pass', 'resource:connect-oidc', 'page:contact'].map((k) => pathOf(k, 'de-DE'));
      for (const path of paths) {
        await open(page, path);
        const toggle = page.locator('button.menu-toggle');
        if (await toggle.isVisible()) {
          await toggle.click();
          for (const trigger of await page.locator('.nav-trigger').all()) await trigger.click();
        } else {
          // Wide header: open the last dropdown so its links join the walk.
          await page.locator('.nav-trigger').last().click();
        }
        await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
        await page.mouse.move(0, 0);
        const problems: string[] = [];
        let stops = 0;
        for (let i = 0; i < 250; i += 1) {
          await page.keyboard.press(tabKey(browserName));
          const seen = await page.evaluate(() => {
            const el = document.activeElement as HTMLElement | null;
            if (!el || el === document.body || el.dataset.walked) return 'end';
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

  test('skip link is first, visible on focus and moves to main', async ({ page, browserName }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, pathOf('page:products', 'de-DE'));
    await page.keyboard.press(tabKey(browserName));
    const skip = page.locator('a.skip-link');
    await expect(skip).toBeFocused();
    await expect(skip).toHaveText(msg('de-DE', 'skip'));
    const box = await skip.boundingBox();
    expect(box && box.width > 40 && box.height >= 44 && box.y >= 0).toBe(true);
    await page.keyboard.press('Enter');
    await expect(page.locator('main#main')).toBeFocused();
    await page.keyboard.press(tabKey(browserName));
    expect(await page.evaluate(() => !!document.activeElement?.closest('main'))).toBe(true);
  });
});

test.describe('menu disclosure and dropdowns', () => {
  test('Enter and Space open the menu, Escape closes it and returns focus, state updates at once', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, 'de');
    const toggle = page.locator('button.menu-toggle');
    const panel = page.locator('#site-menu');
    await expect(toggle).toHaveAccessibleName(msg('de-DE', 'header.menu'));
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
    await page.keyboard.press('Space');
    expect(await toggle.getAttribute('aria-expanded')).toBe('true');
    // A submenu opens inside the menu; Escape closes the submenu first, then the menu.
    const trigger = page.locator('.nav-trigger').first();
    await trigger.focus();
    await page.keyboard.press('Enter');
    expect(await trigger.getAttribute('aria-expanded')).toBe('true');
    await expect(page.locator(`#${await trigger.getAttribute('aria-controls')} a`).first()).toBeVisible();
    await page.keyboard.press('Escape');
    expect(await trigger.getAttribute('aria-expanded')).toBe('false');
    await expect(trigger).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  test('wide screens show the menu band; dropdowns open by click and keyboard and close on Escape', async ({ page, browserName }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, 'en-gb');
    await expect(page.locator('button.menu-toggle')).toBeHidden();
    await expect(page.locator('#site-menu')).toBeVisible();
    const trigger = page.locator('.nav-trigger', { hasText: msg('en-GB', 'nav.offerings') });
    await trigger.click();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const list = page.locator(`#${await trigger.getAttribute('aria-controls')}`);
    await expect(list.getByRole('link').first()).toBeVisible();
    await page.mouse.click(20, 700);
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await trigger.focus();
    await page.keyboard.press('Space');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press(tabKey(browserName));
    await page.keyboard.press('Escape');
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  test('the current page is marked in the menu', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, pathOf('page:solutions', 'tr-TR'));
    await expect(page.locator('#site-menu a[aria-current="page"]')).toHaveText(/Çözümler/);
  });

  test('the primary action is in the phone menu at 320 px', async ({ page }) => {
    // Owner's decision, 27 Dec 2026: it left the header row, so the header takes one row on phones.
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, 'de');
    await page.locator('button.menu-toggle').click();
    await expect(page.locator('.menu-action a')).toBeVisible();
    await expect(page.locator('.menu-action a')).toHaveAttribute('href', /\/de\/kontakt\?intent=sales$/);
  });
});

test.describe('language selector', () => {
  test('lists Deutsch, English (UK), Türkçe and goes to the same record', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    for (const key of ['page:home', 'product:idp-pass', 'solution:passwordless-access', 'page:privacy']) {
      for (const l of LOCALES) {
        await open(page, pathOf(key, l.code));
        const options = page.locator('[data-languages] [data-locale]');
        expect(await options.evaluateAll((els) => els.map((e) => (e.querySelector('[lang]') ?? e).textContent?.trim()))).toEqual(LOCALES.map((x) => x.name));
        for (const other of LOCALES) {
          const href = await page.locator(`[data-languages] a[data-locale="${other.code}"]`).getAttribute('href');
          expect(href, `${key} ${l.code} -> ${other.code}`).toBe(`${SITE_BASE}/${pathOf(key, other.code)}`);
        }
      }
    }
  });

  test('an unpublished translation shows a disabled option, never a jump to the home page', async ({ page }) => {
    const cases: Array<[string, string, string[]]> = [
      ['page:impressum', 'de-DE', ['en-GB', 'tr-TR']],
      ['resource:guideline-documents', 'tr-TR', ['de-DE', 'en-GB']],
    ];
    // The German imprint holds placeholder data and is not built (26 Dec 2026); it joins once real.
    for (const [key, locale, missing] of cases.filter(([key, locale]) => routeOf(key, locale))) {
      await open(page, pathOf(key, locale));
      for (const code of missing) {
        expect(routeOf(key, code), `${key} must stay unpublished in ${code}`).toBeUndefined();
        const option = page.locator(`[data-languages] [data-locale="${code}"]`);
        await expect(option).toHaveAttribute('aria-disabled', 'true');
        await expect(option).toContainText(msg(locale, 'header.notAvailable'));
        await expect(page.locator(`[data-languages] a[data-locale="${code}"]`)).toHaveCount(0);
      }
    }
  });
});

test.describe('answers in <details>', () => {
  test('product answers open and close by keyboard', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await open(page, pathOf('product:idp-pass', 'de-DE'));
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
  // The first press on "system" turns the theme that shows around, so that press always changes something.
  for (const [scheme, first, second] of [['light', 'dark', 'light'], ['dark', 'light', 'dark']] as const) {
    const to = { light: 'theme.toLight', dark: 'theme.toDark' };
    test(`${scheme} system: cycles auto, ${first}, ${second}, names the next state and remembers the choice`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.setViewportSize({ width: 320, height: 568 });
      await open(page, 'de');
      const button = page.locator('button.theme-toggle');
      const html = page.locator('html');
      const ground = () => page.evaluate(() => getComputedStyle(document.documentElement).colorScheme + getComputedStyle(document.body).backgroundColor);
      const before = await ground();
      await expect(html).not.toHaveAttribute('data-theme', /.+/);
      await expect(button).toHaveAccessibleName(msg('de-DE', to[first]));
      await button.click();
      await expect(html).toHaveAttribute('data-theme', first);
      await expect.poll(ground).not.toBe(before);
      await expect(button).toHaveAccessibleName(msg('de-DE', to[second]));
      await button.click();
      await expect(html).toHaveAttribute('data-theme', second);
      await expect(button).toHaveAccessibleName(msg('de-DE', 'theme.toAuto'));
      await page.reload();
      await expect(html).toHaveAttribute('data-theme', second);
      await expect(button).toHaveAccessibleName(msg('de-DE', 'theme.toAuto'));
      await page.locator('button.theme-toggle').click();
      await expect(html).not.toHaveAttribute('data-theme', /.+/);
      await expect(button).toHaveAccessibleName(msg('de-DE', to[first]));
      expect(await page.evaluate(() => localStorage.getItem('idpass-theme'))).toBeNull();
    });
  }

  test('the name follows the system while the page is open', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await open(page, 'tr');
    const button = page.locator('button.theme-toggle');
    await expect(button).toHaveAccessibleName(msg('tr-TR', 'theme.toDark'));
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(button).toHaveAccessibleName(msg('tr-TR', 'theme.toLight'));
    await button.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(button).toHaveAccessibleName(msg('tr-TR', 'theme.toDark'));
    await page.emulateMedia({ colorScheme: 'light' });
    await expect(button).toHaveAccessibleName(msg('tr-TR', 'theme.toAuto'));
  });

  for (const [scheme, stored, key] of [['light', '', 'theme.toDark'], ['dark', '', 'theme.toLight'], ['light', 'light', 'theme.toAuto'], ['dark', 'light', 'theme.toDark']] as const) {
    test(`${scheme} system, stored "${stored}": the name is right before the page scripts run`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.addInitScript((v) => (v ? localStorage.setItem('idpass-theme', v) : undefined), stored);
      // Every module file is held back: what the button says now is what the first paint shows.
      await page.route(/\.js(\?|$)/, (route) => route.abort());
      await page.goto(pathOf('page:home', 'en-GB'));
      await expect(page.locator('button.theme-toggle')).toHaveAccessibleName(msg('en-GB', key));
      await expect(page.locator('button.theme-toggle')).toHaveAttribute('data-state', stored || 'auto');
    });
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the menu is open, script-only controls are hidden and the logo rests as a picture', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, 'de');
    await expect(page.locator('button.menu-toggle')).toBeHidden();
    await expect(page.locator('button.theme-toggle')).toBeHidden();
    await expect(page.locator('.nav-trigger').first()).toBeHidden();
    await expect(page.locator('#site-menu a', { hasText: 'Produkte' }).first()).toBeVisible();
    await expect(page.locator('.hero-logo object')).toHaveCount(0);
    const img = page.locator('.hero-logo img');
    await expect(img).toBeVisible();
    expect(await img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
    await expect(page.locator('.logo-toggle')).toBeHidden();
  });

  test('answers still open', async ({ page }) => {
    await open(page, pathOf('product:idp-pass', 'en-GB'));
    await page.locator('main details > summary').first().click();
    await expect(page.locator('main details').first()).toHaveJSProperty('open', true);
  });
});
