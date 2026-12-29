import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { CLOSED, STORAGE_KEY, WAIT_ATTRIBUTE } from 'bulunabilirlik/language';
import { COMPANY, CONSENT_STORAGE_KEY, PRODUCT_NAME, SITE_BASE } from '../src/site.config.mjs';
import { LOCALES } from '../src/i18n/locales.mjs';
import { FORM_ON, FORM_ONLY, MAIL_ONLY } from './form-state';
import { ROUTES, focusIndicatorProblem, holdMeasurement, msg, open, pageOverflow, pathOf, ready, routeOf, smallText, tabKey, widestElements } from './helpers';

// Language window (owner's decision, December 2026). It opens on the first visit through the root
// address, and on an inner page only when that page's language differs from the guess. The site never
// changes the language by itself; the cookie question comes after the language question.
// The rules live in the bulunabilirlik package; these tests check them through the real pages.

const FIRST_VISIT = { cookies: [], origins: [] };
test.use({ storageState: FIRST_VISIT, locale: 'tr-TR', timezoneId: 'Europe/Istanbul' });

const dialog = (page: Page) => page.locator('dialog.language-dialog');
const banner = (page: Page) => page.locator('[data-consent-banner]');
const radio = (page: Page, code: string) => dialog(page).locator(`input[value="${code}"]`);
const confirm = (page: Page) => dialog(page).locator('button[type="submit"]');
const closeButton = (page: Page) => dialog(page).locator('[data-language-close]');
const stored = (page: Page) => page.evaluate((key) => localStorage.getItem(key), STORAGE_KEY);
const href = (key: string, locale: string) => `${SITE_BASE}/${pathOf(key, locale)}`;
const home = (locale: string) => href('page:home', locale);
const at = (path: string) => (url: URL) => url.pathname === path && url.hash === '';

/** The root address sends the visitor on at once, so the test waits for the page it leads to. */
async function openRoot(page: Page, expected: string) {
  await page.goto('', { waitUntil: 'commit' }).catch((error) => {
    // The redirect may interrupt the first load; the address check below still decides.
    if (!/interrupted|abort|cancel/i.test(String(error))) throw error;
  });
  await page.waitForURL(at(expected));
  await ready(page);
}

async function browserLanguages(page: Page, languages: string[]) {
  await page.addInitScript((list) => Object.defineProperty(navigator, 'languages', { get: () => list, configurable: true }), languages);
}

async function expectNoWindow(page: Page) {
  await expect(page.locator('html')).not.toHaveAttribute(WAIT_ATTRIBUTE);
  await expect(dialog(page)).toHaveCount(0);
}

/** The window is shown, speaks this language and offers it first. */
async function expectWindow(page: Page, code: string) {
  await expect(dialog(page)).toBeVisible();
  await expect(dialog(page)).toHaveAttribute('lang', code);
  await expect(dialog(page).getByRole('heading')).toHaveText(msg(code, 'language.title'));
  await expect(radio(page, code)).toBeChecked();
}

const settled = (page: Page) =>
  page.evaluate(async () => {
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    const dialogs = Array.from(document.querySelectorAll('dialog'));
    await Promise.all(dialogs.flatMap((d) => d.getAnimations({ subtree: true })).map((a) => a.finished.catch(() => undefined)));
  });

test.describe('the guess', () => {
  const cases = [
    { name: 'the browser list in its order', languages: ['fr-FR', 'tr', 'en-GB'], zone: 'Europe/Berlin', guess: 'tr-TR' },
    { name: 'de-AT finds German', languages: ['de-AT'], zone: 'Europe/London', guess: 'de-DE' },
    { name: 'de-CH finds German', languages: ['de-CH', 'en'], zone: 'Europe/Zurich', guess: 'de-DE' },
    { name: 'en-US finds English', languages: ['en-US'], zone: 'Europe/Istanbul', guess: 'en-GB' },
  ];
  for (const c of cases) {
    test(c.name, async ({ page }) => {
      await browserLanguages(page, c.languages);
      await openRoot(page, home('de-DE'));
      await expectWindow(page, c.guess);
    });
  }

  test.describe('time zone', () => {
    test.use({ locale: 'fr-FR', timezoneId: 'Europe/London' });
    test('counts when the browser list names no published language', async ({ page }) => {
      await openRoot(page, home('de-DE'));
      await expectWindow(page, 'en-GB');
    });
  });

  test.describe('nothing known', () => {
    test.use({ locale: 'fr-FR', timezoneId: 'Asia/Tokyo' });
    test('leaves German, the default', async ({ page }) => {
      await openRoot(page, home('de-DE'));
      await expectWindow(page, 'de-DE');
    });
  });

  test('an earlier choice comes before the browser list', async ({ page }) => {
    await page.addInitScript(([key, value]) => localStorage.setItem(key, value), [STORAGE_KEY, 'en-GB']);
    await openRoot(page, home('en-GB'));
    await expectNoWindow(page);
  });

  test('a visitor from a sister site keeps the language of the link', async ({ page }) => {
    await page.goto(pathOf('page:products', 'de-DE'), { referer: 'https://corecore.dev/' });
    await ready(page);
    expect(await page.evaluate(() => document.referrer)).toBe('https://corecore.dev/');
    await expectNoWindow(page);
    expect(await stored(page)).toBeNull();
  });

  test('a visitor from any other site is asked', async ({ page }) => {
    await page.goto(pathOf('page:products', 'de-DE'), { referer: 'https://search.example/' });
    await expectWindow(page, 'tr-TR');
  });
});

test.describe('the root address', () => {
  test('a first visit opens the window on the German home page', async ({ page }) => {
    await openRoot(page, home('de-DE'));
    await expectWindow(page, 'tr-TR');
    expect(new URL(page.url()).hash).toBe('');
    expect(await page.locator('html').getAttribute('lang')).toBe('de-DE');
    // One window with the published languages in the owner's order, each in its own name.
    await expect(dialog(page)).toHaveCount(1);
    expect(await dialog(page).locator('input[name="language"]').evaluateAll((els) => els.map((el) => (el as HTMLInputElement).value))).toEqual(LOCALES.map((l) => l.code));
    await expect(dialog(page).locator('.choice-text')).toHaveText(['Deutsch', 'English', 'Türkçe']);
    for (const l of LOCALES) await expect(dialog(page).locator(`.choice-text[lang="${l.code}"]`)).toHaveCount(1);
  });

  test('after closing, the root address leads to German without a window', async ({ page }) => {
    await openRoot(page, home('de-DE'));
    await closeButton(page).click();
    await expectNoWindow(page);
    expect(await stored(page)).toBe(CLOSED);
    await openRoot(page, home('de-DE'));
    await expectNoWindow(page);
  });

  test('after a choice, the root address leads to that language without a window', async ({ page }) => {
    await openRoot(page, home('de-DE'));
    await confirm(page).click();
    await page.waitForURL(at(home('tr-TR')));
    await openRoot(page, home('tr-TR'));
    await expectNoWindow(page);
  });
});

test.describe('inner pages', () => {
  test('no window when the page already has the guessed language', async ({ page }) => {
    await open(page, pathOf('page:products', 'tr-TR'));
    await expectNoWindow(page);
    await expect(banner(page)).toBeVisible();
  });

  test('confirming goes to the same page in the other language', async ({ page }) => {
    await open(page, pathOf('page:products', 'de-DE'));
    await expectWindow(page, 'tr-TR');
    await radio(page, 'en-GB').check();
    await confirm(page).click();
    await page.waitForURL(at(href('page:products', 'en-GB')));
    await expectNoWindow(page);
    expect(await stored(page)).toBe('en-GB');
  });

  const carriesTheQuery = async (page: Page) => {
    await open(page, `${pathOf('page:contact', 'de-DE')}?intent=sales&product_id=idp-pass#main`);
    await expectWindow(page, 'tr-TR');
    await confirm(page).click();
    await page.waitForURL((url) => url.pathname === href('page:contact', 'tr-TR') && url.hash === '#main');
    expect(new URL(page.url()).search).toBe('?intent=sales&product_id=idp-pass');
  };

  test('the query and the section mark of the address go along, so the e-mail keeps its subject and product', async ({ page }) => {
    test.skip(FORM_ON, MAIL_ONLY);
    await carriesTheQuery(page);
    const context = page.locator('[data-mail-context]');
    await expect(context).toBeVisible();
    const sales = msg('tr-TR', 'contact.intent.sales');
    await expect(context).toContainText(msg('tr-TR', 'contact.contextIntent').replace('{intent}', sales));
    await expect(context).toContainText(msg('tr-TR', 'contact.contextTopic').replace('{topic}', PRODUCT_NAME));
    const mail = await page.locator('[data-mail-contact]').getAttribute('href');
    expect(decodeURIComponent(mail!)).toBe(`mailto:${COMPANY.support_email}?subject=${PRODUCT_NAME}: ${sales}`);
  });

  test('the query and the section mark of the address go along, so the contact form keeps its subject and product', { tag: '@form' }, async ({ page }) => {
    test.skip(!FORM_ON, FORM_ONLY);
    await carriesTheQuery(page);
    await expect(page.locator('input[name="intent"][value="sales"]')).toBeChecked();
    await expect(page.locator('input[name="product_id"]')).toHaveValue('idp-pass');
  });

  test('a page without a version in a language offers that language\'s home page', async ({ page }) => {
    const only = ROUTES.find((r) => LOCALES.some((l) => !routeOf(r.key, l.code)));
    test.skip(!only, 'Every page is published in every language today.');
    const other = LOCALES.find((l) => !routeOf(only!.key, l.code))!.code;
    await browserLanguages(page, [other]);
    await open(page, only!.path);
    await expectWindow(page, other);
    await confirm(page).click();
    await page.waitForURL(at(home(other)));
  });

  test('confirming the language of the page stays there', async ({ page }) => {
    await open(page, pathOf('page:products', 'de-DE'));
    await radio(page, 'de-DE').check();
    await confirm(page).click();
    await expectNoWindow(page);
    expect(new URL(page.url()).pathname).toBe(href('page:products', 'de-DE'));
    expect(await stored(page)).toBe('de-DE');
  });

  for (const way of ['button', 'Escape'] as const) {
    test(`closing with ${way} keeps the language and does not ask again`, async ({ page }) => {
      await open(page, pathOf('page:products', 'de-DE'));
      await expectWindow(page, 'tr-TR');
      if (way === 'button') await closeButton(page).click();
      else await page.keyboard.press('Escape');
      await expectNoWindow(page);
      expect(new URL(page.url()).pathname).toBe(href('page:products', 'de-DE'));
      expect(await stored(page)).toBe(CLOSED);
      await page.reload();
      await expectNoWindow(page);
      await open(page, pathOf('page:company', 'en-GB'));
      await expectNoWindow(page);
    });
  }

  test('after closing, Tab starts at the top of the page again', async ({ page, browserName }) => {
    for (const way of ['Escape', 'button', 'own language'] as const) {
      await page.goto(href('page:products', 'de-DE'));
      await page.evaluate(() => localStorage.clear());
      await page.reload();
      await expectWindow(page, 'tr-TR');
      if (way === 'Escape') await page.keyboard.press('Escape');
      if (way === 'button') await closeButton(page).press('Enter');
      if (way === 'own language') {
        await radio(page, 'de-DE').check();
        await confirm(page).press('Enter');
      }
      await expectNoWindow(page);
      await expect(banner(page)).toBeVisible();
      await page.keyboard.press(tabKey(browserName));
      // Chromium may leave the end of the document first; the stop after that is the first link.
      if (await page.evaluate(() => document.activeElement === document.body)) await page.keyboard.press(tabKey(browserName));
      await expect(page.locator('.skip-link').first(), way).toBeFocused();
    }
  });

  test('a click beside the window does not close it', async ({ page }) => {
    await open(page, pathOf('page:products', 'de-DE'));
    await expectWindow(page, 'tr-TR');
    await page.mouse.click(4, 4);
    await settled(page);
    await expect(dialog(page)).toBeVisible();
    expect(await stored(page)).toBeNull();
  });

  test('the language menu counts as a choice, and moving inside the site never asks', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, pathOf('page:products', 'tr-TR'));
    await page.locator('[aria-controls="sub-language"]').click();
    await page.locator('[data-language-links] a[hreflang="en-GB"]').click();
    await page.waitForURL(at(href('page:products', 'en-GB')));
    await expectNoWindow(page);
    expect(await stored(page)).toBe('en-GB');
    // Without a stored answer an internal link still does not ask.
    await page.evaluate((key) => localStorage.removeItem(key), STORAGE_KEY);
    await page.locator('header .wordmark').click();
    await page.waitForURL(at(home('en-GB')));
    await expectNoWindow(page);
    expect(await stored(page)).toBeNull();
  });
});

test.describe('the cookie question comes second', () => {
  /** Watches every frame: the window and the cookie banner must never be on the screen together. */
  async function watchOverlap(page: Page) {
    await page.addInitScript(() => {
      const look = () => {
        const shown = document.querySelector<HTMLElement>('[data-consent-banner]');
        if (document.querySelector('dialog.language-dialog') && shown && !shown.hidden) sessionStorage.setItem('overlap', location.pathname);
        requestAnimationFrame(look);
      };
      look();
    });
  }
  const overlap = (page: Page) => page.evaluate(() => sessionStorage.getItem('overlap'));

  test('it waits for the window and comes after closing', async ({ page }) => {
    await watchOverlap(page);
    const outside = await holdMeasurement(page);
    await openRoot(page, home('de-DE'));
    await expectWindow(page, 'tr-TR');
    await settled(page);
    await expect(banner(page)).toBeHidden();
    await closeButton(page).click();
    await expect(banner(page)).toBeVisible();
    await expect(banner(page).locator('h2')).toHaveText(msg('de-DE', 'consent.title'));
    expect(await overlap(page)).toBeNull();
    await page.waitForLoadState('networkidle');
    expect(outside).toEqual([]);
  });

  test('it comes on the next page in the chosen language; the back button still works', async ({ page }) => {
    await watchOverlap(page);
    const outside = await holdMeasurement(page);
    await openRoot(page, home('de-DE'));
    await confirm(page).click();
    await page.waitForURL(at(home('tr-TR')));
    await expect(banner(page)).toBeVisible();
    await expect(banner(page).locator('h2')).toHaveText(msg('tr-TR', 'consent.title'));
    await page.goBack();
    await page.waitForURL(at(home('de-DE')));
    await expectNoWindow(page);
    await expect(banner(page)).toBeVisible();
    await banner(page).locator('[data-consent-action="reject"]').click();
    await expect(banner(page)).toBeHidden();
    expect(await overlap(page)).toBeNull();
    expect(outside).toEqual([]);
  });
});

test('coming back from the back-forward cache leaves no window; menus and cookie settings work with the mouse', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await holdMeasurement(page);
  // The answer 204 keeps the page where it is, as if the visitor had left and come back.
  const asked: string[] = [];
  await page.route((url) => url.pathname === href('page:products', 'tr-TR'), (route) => {
    asked.push(route.request().url());
    return route.fulfill({ status: 204 });
  });
  await open(page, pathOf('page:products', 'de-DE'));
  await expectWindow(page, 'tr-TR');
  await confirm(page).click();
  await expect.poll(() => asked.length).toBe(1);
  await page.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
  await expectNoWindow(page);
  expect(await stored(page)).toBe('tr-TR');
  // Real mouse clicks: nothing invisible may lie over the page.
  const menu = page.locator('[aria-controls="sub-language"]');
  await menu.click();
  await expect(page.locator('#sub-language a[hreflang="en-GB"]')).toBeVisible();
  await menu.click();
  await expect(page.locator('#sub-language')).toBeHidden();
  await expect(banner(page)).toBeVisible();
  await banner(page).locator('[data-consent-toggle]').click();
  await banner(page).locator('label.choice', { has: page.locator('[data-consent-category="analytics"]') }).click();
  await expect(banner(page).locator('[data-consent-category="analytics"]')).toBeChecked();
  await banner(page).locator('[data-consent-action="reject"]').click();
  await expect(banner(page)).toBeHidden();
  await page.locator('footer a[data-consent-open]').click();
  await expect(banner(page)).toBeVisible();
  await expect(page.locator('.language-dialog')).toHaveCount(0);
});

test('closing the window in one tab keeps the language chosen in another', async ({ page, context }) => {
  await open(page, pathOf('page:products', 'de-DE'));
  const second = await context.newPage();
  await open(second, pathOf('page:products', 'de-DE'));
  await expectWindow(second, 'tr-TR');
  await page.bringToFront();
  await confirm(page).click();
  await page.waitForURL(at(href('page:products', 'tr-TR')));
  await second.bringToFront();
  await closeButton(second).click();
  await expectNoWindow(second);
  expect(await stored(second)).toBe('tr-TR');
});

test('a language link on the 404 page counts as a choice', async ({ page }) => {
  await page.goto('de/gibt-es-nicht');
  await expect(dialog(page)).toHaveCount(0);
  await page.locator('header [data-language-links] a[hreflang="en-GB"]').click();
  await page.waitForURL(at(home('en-GB')));
  await expectNoWindow(page);
  expect(await stored(page)).toBe('en-GB');
});

test.describe('keyboard', () => {
  test('starts on the selected language, arrows move, Tab stays inside, Enter confirms', async ({ page, browserName }) => {
    await open(page, pathOf('page:products', 'de-DE'));
    await expectWindow(page, 'tr-TR');
    await expect(radio(page, 'tr-TR')).toBeFocused();
    const seen: string[] = [];
    for (let i = 0; i < 6; i += 1) {
      await page.keyboard.press(tabKey(browserName));
      const where = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        // The browser may pass its own controls between the last and the first stop.
        if (!el || el === document.body || el.matches('dialog')) return '';
        return el.closest('dialog') ? el.getAttribute('type') : `outside: ${el.outerHTML.slice(0, 80)}`;
      });
      if (!where) continue;
      seen.push(where);
      expect(await focusIndicatorProblem(page)).toBe('');
    }
    expect([...new Set(seen)].sort()).toEqual(['button', 'radio', 'submit']);
    await radio(page, 'tr-TR').focus();
    await page.keyboard.press('ArrowUp');
    await expect(radio(page, 'en-GB')).toBeFocused();
    await expect(radio(page, 'en-GB')).toBeChecked();
    expect(await focusIndicatorProblem(page)).toBe('');
    // The focused radio button keeps its round shape.
    expect(await radio(page, 'en-GB').evaluate((el) => getComputedStyle(el).borderEndStartRadius)).toBe('999px');
    await page.keyboard.press('Enter');
    await page.waitForURL(at(href('page:products', 'en-GB')));
  });

  test('forced colours keep the selected language and the focus visible', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'Only Chromium emulates forced colours.');
    await page.emulateMedia({ forcedColors: 'active' });
    await open(page, pathOf('page:products', 'de-DE'));
    await page.keyboard.press('Tab');
    await page.keyboard.press('Shift+Tab');
    await expect(radio(page, 'tr-TR')).toBeFocused();
    const look = await radio(page, 'tr-TR').evaluate((el) => {
      const own = getComputedStyle(el);
      return { outline: `${own.outlineStyle} ${own.outlineWidth}`, dot: getComputedStyle(el, '::before').backgroundColor, ground: own.backgroundColor };
    });
    expect(look.outline).toBe('solid 2px');
    expect(look.dot).not.toBe(look.ground);
  });
});

test('a cookie decision made elsewhere while the window is open counts on this page', async ({ page }) => {
  await open(page, pathOf('page:products', 'de-DE'));
  await expectWindow(page, 'tr-TR');
  await page.evaluate(
    ([key, value]) => localStorage.setItem(key, value),
    [CONSENT_STORAGE_KEY, JSON.stringify({ v: 1, date: new Date().toISOString(), analytics: false, marketing: false })],
  );
  await closeButton(page).click();
  await expectNoWindow(page);
  await expect(banner(page)).toBeHidden();
  expect(await page.evaluate(() => (window as any).consent.decided)).toBe(true);
});

test('the focus mark on the confirm button has 3:1 contrast in both themes', async ({ page, browserName }) => {
  await open(page, pathOf('page:products', 'de-DE'));
  await expectWindow(page, 'tr-TR');
  await page.keyboard.press(tabKey(browserName));
  await expect(confirm(page)).toBeFocused();
  for (const colorScheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme });
    const ratio = () =>
      confirm(page).evaluate((el) => {
        const lum = (rgb: string) => {
          const [r, g, b] = rgb.match(/[\d.]+/g)!.slice(0, 3).map((v) => {
            const c = Number(v) / 255;
            return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const s = getComputedStyle(el);
        const [a, b] = [lum(s.boxShadow.match(/rgba?\([^)]*\)/)![0]), lum(s.backgroundColor)].sort((x, y) => y - x);
        return (a + 0.05) / (b + 0.05);
      });
    await expect.poll(ratio, colorScheme).toBeGreaterThanOrEqual(3);
  }
});

test.describe('layout', () => {
  const sizes = [
    { width: 320, height: 568, root: 100 },
    { width: 360, height: 640, root: 100 },
    { width: 375, height: 667, root: 100 },
    { width: 390, height: 844, root: 100 },
    // Both sides of the 30rem limit. Narrow and low at once (479 px) scrolls inside the window.
    { width: 479, height: 320, root: 100, scrolls: true },
    { width: 480, height: 320, root: 100 },
    { width: 481, height: 320, root: 100 },
    { width: 568, height: 320, root: 100 },
    { width: 768, height: 1024, root: 100 },
    { width: 1366, height: 900, root: 100 },
    { width: 320, height: 568, root: 200 },
    { width: 568, height: 320, root: 200 },
  ];
  for (const { width, height, root, scrolls } of sizes) {
    test(`${width}x${height} at ${root} % text`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      if (root !== 100) {
        await page.addInitScript((size) => {
          document.addEventListener('DOMContentLoaded', () => (document.documentElement.style.fontSize = `${size}%`));
        }, root);
      }
      for (const code of LOCALES.map((l) => l.code)) {
        await page.evaluate((key) => location.origin !== 'null' && localStorage.removeItem(key), STORAGE_KEY).catch(() => undefined);
        await browserLanguages(page, [code]);
        await openRoot(page, home('de-DE'));
        await expectWindow(page, code);
        await settled(page);
        expect(await pageOverflow(page), await widestElements(page)).toBeLessThanOrEqual(0);
        const box = (await dialog(page).boundingBox())!;
        expect(box.x).toBeGreaterThanOrEqual(0);
        expect(box.y).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width).toBeLessThanOrEqual(width);
        expect(box.y + box.height).toBeLessThanOrEqual(height);
        const inner = await dialog(page).evaluate((el) => ({ wide: el.scrollWidth - el.clientWidth, high: el.scrollHeight - el.clientHeight, overflow: getComputedStyle(el).overflowY }));
        expect(inner.wide, `${code}: sideways overflow in the window`).toBeLessThanOrEqual(0);
        if (root === 100 && !scrolls) expect(inner.high, `${code}: everything fits without scrolling`).toBeLessThanOrEqual(0);
        else expect(inner.overflow).toBe('auto');
        // Every control can be reached, is large enough and holds its whole text.
        for (const control of await dialog(page).locator('.choice, button').all()) {
          await control.scrollIntoViewIfNeeded();
          await expect(control).toBeInViewport({ ratio: 0.99 });
          expect((await control.boundingBox())!.height).toBeGreaterThanOrEqual(44);
          expect(await control.evaluate((el) => el.scrollWidth - el.clientWidth), await control.innerText()).toBeLessThanOrEqual(0);
        }
        expect(await smallText(page)).toEqual([]);
        // No language name is broken across lines, not even with very large text.
        const lines = await dialog(page).locator('.choice-text').evaluateAll((els) =>
          els.map((el) => {
            const range = document.createRange();
            range.selectNodeContents(el);
            return new Set(Array.from(range.getClientRects(), (r) => Math.round(r.top))).size;
          }),
        );
        expect(lines, `${code}: lines per language name`).toEqual([1, 1, 1]);
      }
    });
  }

  for (const scheme of ['light', 'dark'] as const) {
    test(`axe finds nothing in the ${scheme} scheme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.setViewportSize({ width: 320, height: 568 });
      await openRoot(page, home('de-DE'));
      await expectWindow(page, 'tr-TR');
      await settled(page);
      const result = await new AxeBuilder({ page }).include('dialog.language-dialog').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      expect(result.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`)).toEqual([]);
    });
  }
});

test.describe('motion', () => {
  const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
  /** Records every transition that runs on the window, with its direction. */
  async function recordTransitions(page: Page) {
    await page.addInitScript(() => {
      const seen: any[] = ((window as any).__moves = []);
      document.addEventListener(
        'transitionrun',
        (event) => {
          const el = event.target as HTMLElement;
          if (!el.matches?.('dialog.language-dialog') || event.pseudoElement) return;
          // Read from the styles: on a slow machine the transition itself can be over before this event arrives.
          const s = getComputedStyle(el);
          const list = (value: string) => value.split(/,\s*(?![^(]*\))/);
          const i = list(s.transitionProperty).indexOf(event.propertyName);
          const at = (values: string[]) => values[i % values.length];
          const duration = at(list(s.transitionDuration));
          seen.push({ open: (el as HTMLDialogElement).open, property: event.propertyName, duration: parseFloat(duration) * (duration.endsWith('ms') ? 1 : 1000), easing: at(list(s.transitionTimingFunction)) });
        },
        true,
      );
    });
  }
  const moves = (page: Page) => page.evaluate(() => (window as any).__moves as Array<{ open: boolean; property: string; duration: number; easing: string }>);

  test('opening and closing use the motion tokens', async ({ page }) => {
    await recordTransitions(page);
    await open(page, pathOf('page:products', 'de-DE'));
    await expectWindow(page, 'tr-TR');
    await settled(page);
    await settled(page);
    // The scrim behind the window fades as well, in every engine (WebKit drops a dialog's own backdrop at once).
    const scrim = await page.evaluate(() => {
      const el = document.querySelector('.scrim')!;
      const shown = getComputedStyle(el).opacity;
      const win = document.querySelector<HTMLDialogElement>('dialog.language-dialog')!;
      win.querySelector<HTMLElement>('[data-language-close]')!.click();
      return {
        shown,
        // Read in the same step as the click: the window leaves the page when its motion ends.
        window: win.getAnimations().map((a) => ({ open: win.open, property: (a as CSSTransition).transitionProperty, duration: Number(a.effect!.getTiming().duration), easing: a.effect!.getTiming().easing })),
        below: getComputedStyle(el).opacity,
        moves: el.getAnimations().map((a) => [(a as CSSTransition).transitionProperty, Number(a.effect!.getTiming().duration), a.effect!.getTiming().easing]),
      };
    });
    expect(scrim.shown).toBe('1');
    expect(scrim.below).toBe('1');
    expect(scrim.moves).toContainEqual(['opacity', 240, 'cubic-bezier(0.65, 0, 0.35, 1)']);
    await expect(dialog(page)).toHaveCount(0);
    const all = [...(await moves(page)).filter((m) => m.open), ...scrim.window];
    for (const state of [true, false]) {
      const part = all.filter((m) => m.open === state);
      expect(part.map((m) => m.property), state ? 'opening' : 'closing').toContain('opacity');
      expect(part.map((m) => m.property)).toContain('translate');
      for (const m of part) expect([m.duration, m.easing], m.property).toEqual([240, EASE]);
    }
  });

  test('reduced motion: no travel and no wait', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await recordTransitions(page);
    await open(page, pathOf('page:products', 'de-DE'));
    await expectWindow(page, 'tr-TR');
    await closeButton(page).click();
    await expect(dialog(page)).toHaveCount(0);
    const all = await moves(page);
    expect(all.map((m) => m.property)).not.toContain('translate');
    for (const m of all) expect(m.duration).toBeLessThanOrEqual(1);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('the root address leads to German; the page has no window and keeps its language links', async ({ page }) => {
    await page.goto('', { waitUntil: 'commit' });
    await page.waitForURL(at(home('de-DE')));
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('dialog')).toHaveCount(0);
    await expect(banner(page)).toBeHidden();
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    for (const l of LOCALES) await expect(page.locator(`link[rel="alternate"][hreflang="${l.code}"]`)).toHaveCount(1);
  });
});

test('the window is only in a template, on real pages only', async ({ request }) => {
  const source = async (path: string) => (await request.get(path)).text();
  const page = await source(pathOf('page:products', 'en-GB'));
  expect(page).toMatch(new RegExp(`<html[^>]*\\b${WAIT_ATTRIBUTE}\\b`));
  expect(page.replace(/<template data-language-choice[\s\S]*?<\/template>/, '')).not.toContain('<dialog');
  // Search engines read data-nosnippet on div, span and section only.
  expect(page.match(/<dialog class="language-dialog"[^>]*>\s*<div class="language-body" data-nosnippet>/g)).toHaveLength(LOCALES.length);
  expect(page).not.toMatch(/<dialog[^>]*data-nosnippet/);
  expect(page.indexOf('data-language-choice')).toBeGreaterThan(page.indexOf('</main>'));
  expect(page.indexOf('data-language-choice')).toBeLessThan(page.indexOf('data-consent-banner'));
  for (const path of ['404.html', '']) {
    const other = await source(path);
    expect(other, path).not.toContain('data-language-choice');
    expect(other, path).not.toMatch(new RegExp(`<html[^>]*${WAIT_ATTRIBUTE}`));
  }
});

const SISTERS = ['corecore.dev', 'corecore.app', 'atonota.com'];
test('links to the sister sites keep the language and send the referrer', async ({ page }) => {
  for (const { code, prefix } of LOCALES) {
    await page.goto(pathOf('page:company', code));
    // Found by address, not by name: a text may call the site "AtonotA" and may link a page of it.
    const links = page.locator('main a').and(page.locator(SISTERS.map((host) => `[href^="https://${host}"]`).join(', ')));
    for (const host of SISTERS) await expect(page.locator(`main a[href="https://${host}/${prefix}"]`).first(), `${code} ${host}`).toBeAttached();
    for (const link of await links.all()) {
      expect(`${await link.getAttribute('href')}/`, code).toMatch(new RegExp(`^https://(${SISTERS.join('|')})/${prefix}/`));
      expect((await link.getAttribute('rel')) ?? '').not.toContain('noreferrer');
    }
  }
});

test('touch: tap a language and confirm @touch', async ({ page }) => {
  const outside = await holdMeasurement(page);
  await openRoot(page, home('de-DE'));
  await expectWindow(page, 'tr-TR');
  await settled(page);
  for (const control of await dialog(page).locator('.choice, button').all()) {
    const box = (await control.boundingBox())!;
    expect(Math.min(box.width, box.height), await control.innerText()).toBeGreaterThanOrEqual(48);
  }
  await dialog(page).locator('.choice', { hasText: 'English' }).tap();
  await expect(radio(page, 'en-GB')).toBeChecked();
  await confirm(page).tap();
  await page.waitForURL(at(home('en-GB')));
  await expect(banner(page)).toBeVisible();
  await expect(banner(page).locator('h2')).toHaveText(msg('en-GB', 'consent.title'));
  expect(outside).toEqual([]);
});

// The language entry is a third stored entry. The approved sentence must stand in both legal texts.
const STORED = {
  'de-DE': 'Ihr Browser speichert außerdem Ihre Sprachwahl oder dass Sie das Sprachfenster geschlossen haben (Eintrag site-language). Dieser Eintrag bleibt auf Ihrem Gerät, bis Sie ihn löschen.',
  'en-GB': 'Your browser also stores your language choice, or that you closed the language window (entry site-language). This entry stays on your device until you delete it.',
  'tr-TR': 'Tarayıcınız dil seçiminizi de saklar. Pencereyi kapattıysanız bunu saklar. Kaydın adı site-language olur. Siz silene kadar bu kayıt cihazınızda kalır.',
} as const;
const NECESSARY = {
  'de-DE': 'Speichert Ihre Design-, Sprach- und Cookie-Wahl auf Ihrem Gerät. Immer aktiv.',
  'en-GB': 'Keeps your theme, language and cookie choice on your device. Always on.',
  'tr-TR': 'Tema, dil ve çerez seçiminizi cihazınızda saklar. Her zaman açıktır.',
} as const;
test('privacy notice and cookie policy describe the language entry in every language', async ({ page }) => {
  for (const [locale, sentence] of Object.entries(STORED)) {
    for (const path of [pathOf('page:privacy', locale), pathOf('page:cookies', locale)]) {
      await page.goto(path);
      const text = (await page.locator('main').innerText()).replace(/[\u00ad\u2060\u200b„“”]/g, '').replace(/\s+/g, ' ');
      expect(text, path).toContain(sentence);
      expect(text, path).not.toMatch(/(zwei|beiden?) (Einträge|Einstellungen)|(two|both) (entries|settings)|\biki (kayıt|kaydı|ayar)/i);
      // The consent banner names the entry as well.
      const banner = (await page.evaluate(() => document.body.textContent ?? '')).replace(/[\u00ad\u2060\u200b]/g, '').replace(/\s+/g, ' ');
      expect(banner, path).toContain(NECESSARY[locale as keyof typeof NECESSARY]);
    }
  }
});
