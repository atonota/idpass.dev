import { expect, test, type Page } from '@playwright/test';
import { NO_CONSENT } from '../playwright.config';
import { CONSENT_STORAGE_KEY, GTM_CONTAINER_ID } from '../src/site.config.mjs';
import { holdMeasurement, msg, open, pathOf } from './helpers';

// Measurement through Google Tag Manager (owner's decision, 26 Dec 2026). Nothing from another host
// loads and no cookie is set until the visitor allows analytics or marketing. After consent, the page
// sends Google's consent signals first and loads the Tag Manager container exactly once.
// The real services are never contacted: holdMeasurement answers every request to another host.

const GTM = `https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`;

/** The data layer as plain values: gtag() pushes an Arguments object, which becomes an array. */
const dataLayer = (page: Page) =>
  page.evaluate(() => {
    const dl = (window as any).dataLayer as unknown[] | undefined;
    if (!dl) return null;
    return Array.from(dl, (e: any) => (e && typeof e === 'object' && typeof e.length === 'number' ? Array.from(e) : e)) as any[];
  });
const consentCalls = (dl: any[], kind: 'default' | 'update') => dl.filter((e) => Array.isArray(e) && e[0] === 'consent' && e[1] === kind).map((e) => e[2]);
const consentEvents = (dl: any[]) => dl.filter((e) => e && !Array.isArray(e) && e.event === 'consent_update');
const gtmScripts = (page: Page) => page.locator('script[src*="gtm.js"]').count();

async function settle(page: Page) {
  // Now and then the browser never reports "networkidle", although every request has been answered. Five
  // quiet seconds are longer than the half second that event stands for, so the checks lose nothing.
  await page.waitForLoadState('networkidle', { timeout: 5000 }).catch(() => undefined);
}

test.describe('before consent', () => {
  test.use({ storageState: NO_CONSENT });

  test('an undecided visitor gets no request to another host, no cookie and no Tag Manager', async ({ page }) => {
    const outside = await holdMeasurement(page);
    for (const path of [pathOf('page:home', 'de-DE'), pathOf('page:cookies', 'en-GB'), pathOf('page:contact', 'tr-TR')]) {
      await open(page, path);
      await settle(page);
      await expect(page.locator('[data-consent-banner]')).toBeVisible();
      expect(await page.evaluate(() => (window as any).consent?.decided)).toBe(false);
      expect(await dataLayer(page), path).toBeNull();
      expect(await gtmScripts(page), path).toBe(0);
    }
    expect(outside).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
  });

  test('"Reject all" keeps everything off', async ({ page }) => {
    const outside = await holdMeasurement(page);
    await open(page, pathOf('page:home', 'en-GB'));
    await page.locator('[data-consent-action="reject"]').click();
    await expect(page.locator('[data-consent-banner]')).toBeHidden();
    await settle(page);
    await open(page, pathOf('page:products', 'en-GB'));
    await settle(page);
    expect(outside).toEqual([]);
    expect(await dataLayer(page)).toBeNull();
    expect(await gtmScripts(page)).toBe(0);
    expect(await page.context().cookies()).toEqual([]);
  });

  test('allowing analytics sends the consent default first, then the update, then loads Tag Manager once', async ({ page }) => {
    const outside = await holdMeasurement(page);
    await open(page, pathOf('page:home', 'de-DE'));
    expect(await dataLayer(page)).toBeNull();
    await page.locator('[data-consent-toggle]').click();
    await page.locator('[data-consent-category="analytics"]').check();
    await page.locator('[data-consent-action="save"]').click();
    await expect.poll(() => page.evaluate(() => (window as any).__gtmRuns ?? 0)).toBe(1);
    await settle(page);
    expect(outside).toEqual([GTM]);
    expect(await gtmScripts(page)).toBe(1);
    expect(await page.locator('script[src*="gtm.js"]').getAttribute('async')).not.toBeNull();

    const dl = (await dataLayer(page))!;
    const defaults = consentCalls(dl, 'default');
    expect(defaults).toEqual([
      { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', functionality_storage: 'granted', security_storage: 'granted', wait_for_update: 500 },
    ]);
    const first = (kind: 'default' | 'update') => dl.findIndex((e) => Array.isArray(e) && e[0] === 'consent' && e[1] === kind);
    expect(first('default')).toBe(0);
    expect(first('update')).toBeGreaterThan(first('default'));
    expect(consentCalls(dl, 'update')).toEqual([{ analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' }]);
    expect(consentEvents(dl)).toEqual([{ event: 'consent_update', consent_analytics: true, consent_marketing: false }]);
    // The container starts with its usual start event, after the consent signals.
    const start = dl.findIndex((e) => e && !Array.isArray(e) && e.event === 'gtm.js');
    expect(start).toBeGreaterThan(first('update'));
  });

  test('accept, then reject: the page sends a denied update, removes measurement cookies and does not load again', async ({ page }) => {
    const outside = await holdMeasurement(page);
    await open(page, pathOf('page:home', 'en-GB'));
    await page.locator('[data-consent-action="accept"]').click();
    // The banner must finish closing before the footer link opens it again.
    await expect(page.locator('[data-consent-banner]')).toBeHidden();
    await expect.poll(() => page.evaluate(() => (window as any).__gtmRuns ?? 0)).toBe(1);
    let dl = (await dataLayer(page))!;
    expect(consentCalls(dl, 'update')).toEqual([{ analytics_storage: 'granted', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' }]);
    // Cookies a measurement service would set on this site.
    await page.evaluate(() => {
      for (const name of ['_ga', '_ga_TEST123', '_gid', '_ym_uid', '_ym_d', '_clck', '_clsk']) document.cookie = `${name}=1; path=/; max-age=3600`;
    });
    expect((await page.context().cookies()).length).toBe(7);

    await page.locator('footer a[data-consent-open]').click();
    await page.locator('[data-consent-action="reject"]').click();
    await expect(page.locator('[data-consent-banner]')).toBeHidden();
    await settle(page);
    dl = (await dataLayer(page))!;
    const updates = consentCalls(dl, 'update');
    expect(updates).toHaveLength(2);
    expect(updates[1]).toEqual({ analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    expect(consentEvents(dl).at(-1)).toEqual({ event: 'consent_update', consent_analytics: false, consent_marketing: false });
    expect(consentCalls(dl, 'default')).toHaveLength(1);
    expect(await page.context().cookies()).toEqual([]);
    expect(await page.evaluate(() => (window as any).__gtmRuns)).toBe(1);
    expect(await gtmScripts(page)).toBe(1);
    expect(outside).toEqual([GTM]);
  });
});

test.describe('withdrawing analytics only', () => {
  test.use({ storageState: NO_CONSENT });

  test('analytics off, marketing on: the update denies analytics and the measurement cookies go', async ({ page }) => {
    const outside = await holdMeasurement(page);
    await open(page, pathOf('page:home', 'tr-TR'));
    await page.locator('[data-consent-action="accept"]').click();
    // The banner must finish closing before the footer link opens it again.
    await expect(page.locator('[data-consent-banner]')).toBeHidden();
    await expect.poll(() => page.evaluate(() => (window as any).__gtmRuns ?? 0)).toBe(1);
    await page.evaluate(() => {
      for (const name of ['_ga', '_clck']) document.cookie = `${name}=1; path=/; max-age=3600`;
    });
    await page.locator('footer a[data-consent-open]').click();
    await page.locator('[data-consent-toggle]').click();
    await page.locator('[data-consent-category="analytics"]').uncheck();
    await expect(page.locator('[data-consent-category="marketing"]')).toBeChecked();
    await page.locator('[data-consent-action="save"]').click();
    await expect(page.locator('[data-consent-banner]')).toBeHidden();
    const dl = (await dataLayer(page))!;
    expect(consentCalls(dl, 'update').at(-1)).toEqual({ analytics_storage: 'denied', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' });
    expect(consentEvents(dl).at(-1)).toEqual({ event: 'consent_update', consent_analytics: false, consent_marketing: true });
    expect(await page.context().cookies()).toEqual([]);
    expect(outside).toEqual([GTM]);
  });
});

test.describe('a stored choice', () => {
  test('a stored rejection removes cookies and Metrica storage left from an earlier consent', async ({ page, baseURL }) => {
    const outside = await holdMeasurement(page);
    const host = new URL(baseURL!).hostname;
    await page.context().addCookies(['_ga', '_ga_TEST123', '_ym_uid', '_clsk'].map((name) => ({ name, value: '1', domain: host, path: '/' })));
    await page.context().addInitScript(() => {
      if (!sessionStorage.getItem('seeded')) {
        localStorage.setItem('_ym_uid', '1');
        localStorage.setItem('_ym123_lsid', '1');
        sessionStorage.setItem('seeded', '1');
      }
    });
    await open(page, pathOf('page:home', 'de-DE'));
    await settle(page);
    expect(await page.context().cookies()).toEqual([]);
    expect(await page.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith('_ym')))).toEqual([]);
    // The stored choice itself stays.
    expect(await page.evaluate((k) => localStorage.getItem(k), CONSENT_STORAGE_KEY)).not.toBeNull();
    expect(await dataLayer(page)).toBeNull();
    expect(outside).toEqual([]);
  });

  test('a stored rejection loads nothing on any page', async ({ page }) => {
    // The default test state stores analytics and marketing as false (playwright.config.ts).
    const outside = await holdMeasurement(page);
    for (const path of [pathOf('page:home', 'tr-TR'), pathOf('page:privacy', 'de-DE')]) {
      await open(page, path);
      await settle(page);
      expect(await dataLayer(page), path).toBeNull();
    }
    expect(outside).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
  });

  test('a stored marketing-only consent loads Tag Manager at start with analytics denied', async ({ page }) => {
    await page.context().addInitScript(
      ([key, value]) => localStorage.setItem(key, value),
      [CONSENT_STORAGE_KEY, JSON.stringify({ v: 1, date: new Date().toISOString(), analytics: false, marketing: true })],
    );
    const outside = await holdMeasurement(page);
    await open(page, pathOf('page:home', 'en-GB'));
    await expect.poll(() => page.evaluate(() => (window as any).__gtmRuns ?? 0)).toBe(1);
    await settle(page);
    const dl = (await dataLayer(page))!;
    expect(consentCalls(dl, 'update')).toEqual([{ analytics_storage: 'denied', ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted' }]);
    expect(consentEvents(dl)).toEqual([{ event: 'consent_update', consent_analytics: false, consent_marketing: true }]);
    expect(outside).toEqual([GTM]);
  });
});

test('the banner names the three measurement services', () => {
  for (const locale of ['de-DE', 'en-GB', 'tr-TR']) {
    for (const key of ['consent.text', 'consent.analyticsText']) {
      for (const name of ['Google Analytics', 'Yandex Metrica', 'Microsoft Clarity']) expect(msg(locale, key), `${locale} ${key} ${name}`).toContain(name);
    }
  }
});

test('the privacy notice names the measurement services and no longer says nothing is measured', async ({ page }) => {
  for (const locale of ['de-DE', 'en-GB', 'tr-TR']) {
    await open(page, pathOf('page:privacy', locale));
    const text = await page.locator('main').innerText();
    for (const name of ['Google Tag Manager', 'Google Analytics', 'Yandex Metrica', 'Microsoft Clarity']) expect(text, `${locale} ${name}`).toContain(name);
    expect(text, locale).not.toMatch(/website sets no cookies|no analytics or tracking tools|loads no analytics|Website setzt keine Cookies|keine Werkzeuge zur Analyse|keinen einzigen Analyse|site çerez kullanmaz|ziyaretleri ölçen bir araç kullanmaz|hiçbir ölçüm ya da reklam hizmeti yüklemez/i);
  }
});
