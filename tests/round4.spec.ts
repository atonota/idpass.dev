import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { NO_CONSENT } from '../playwright.config';
import { COMPANY, CONSENT_STORAGE_KEY, EXTERNAL_LINKS, GTM_CONTAINER_ID, SITE_BASE } from '../src/site.config.mjs';
import { LOCALES } from '../src/i18n/locales.mjs';
import { RECORDS, ROUTES, SAMPLE_ONLY, expectBannerHeight, holdMeasurement, msg, open, pageOverflow, pathOf, routeOf, tabKey, widestElements } from './helpers';
import { FORM_ON, FORM_ONLY, anyPathOf } from './form-state';

// Round 4: topic combobox, consent banner, content sections, listing characters, the human sitemap,
// the legal changes and the AtonotA investor story.

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const axe = async (page: Page) =>
  (await new AxeBuilder({ page }).withTags(TAGS).analyze()).violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(' | ')}`);

test.describe('topic combobox (APG select-only)', () => {
  test('keyboard: open, move, type ahead, choose, close, focus stays', { tag: '@form' }, async ({ page }) => {
    test.skip(!FORM_ON, FORM_ONLY);
    await open(page, pathOf('page:contact', 'de-DE'));
    const form = page.locator('form[data-form="contact"]');
    const combo = form.getByRole('combobox');
    const intents = ['sales', 'demo', 'partnership', 'supplier', 'media', 'general'].map((i) => msg('de-DE', `contact.intent.${i}`));
    await expect(combo).toHaveAttribute('aria-haspopup', 'listbox');
    await expect(combo).toHaveAttribute('aria-expanded', 'false');
    await expect(combo).toHaveAccessibleName(new RegExp(msg('de-DE', 'contact.intentTitle')));
    await expect(form.locator('.choices')).toBeHidden();
    await combo.focus();
    await page.keyboard.press('ArrowDown');
    await expect(combo).toHaveAttribute('aria-expanded', 'true');
    const listbox = form.getByRole('listbox');
    await expect(listbox).toBeVisible();
    await expect(listbox.getByRole('option')).toHaveText(intents);
    const active = () => combo.evaluate((el) => document.getElementById(el.getAttribute('aria-activedescendant') ?? '')?.textContent);
    expect(await active()).toBe(intents[0]);
    await page.keyboard.press('ArrowDown');
    expect(await active()).toBe(intents[1]);
    await page.keyboard.press('End');
    expect(await active()).toBe(intents[5]);
    await page.keyboard.press('Home');
    expect(await active()).toBe(intents[0]);
    await page.keyboard.type(intents[4].slice(0, 2));
    expect(await active()).toBe(intents[4]);
    await page.keyboard.press('Enter');
    await expect(combo).toHaveAttribute('aria-expanded', 'false');
    await expect(listbox).toBeHidden();
    await expect(combo).toBeFocused();
    await expect(combo).toContainText(intents[4]);
    await expect(form.locator('input[name="intent"][value="media"]')).toBeChecked();
    await expect(form.locator('[data-intent="media"]')).toBeVisible();
    // Escape closes without changing the value; Space opens; Alt+ArrowDown style keys do not lose focus.
    await page.keyboard.press(' ');
    await expect(combo).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('Escape');
    await expect(combo).toHaveAttribute('aria-expanded', 'false');
    await expect(form.locator('input[name="intent"][value="media"]')).toBeChecked();
    await expect(combo).toBeFocused();
  });

  test('an empty choice is an error that points to the combobox', { tag: '@form' }, async ({ page }) => {
    test.skip(!FORM_ON, FORM_ONLY);
    await open(page, anyPathOf('page:speak_up', 'en-GB'));
    const form = page.locator('form[data-form="speak_up"]');
    await form.locator('button[type="submit"]').click();
    const combo = form.getByRole('combobox');
    await expect(combo).toHaveAttribute('aria-invalid', 'true');
    const id = await combo.getAttribute('id');
    await expect(form.locator(`.error-summary a[href="#${id}"]`)).toHaveCount(1);
    await form.locator(`.error-summary a[href="#${id}"]`).click();
    await expect(combo).toBeFocused();
  });

  test('the open list has no axe violations in light and dark', { tag: '@form' }, async ({ page }) => {
    test.skip(!FORM_ON, FORM_ONLY);
    for (const scheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: scheme });
      await open(page, pathOf('page:contact', 'tr-TR'));
      await page.locator('form[data-form="contact"]').getByRole('combobox').click();
      expect(await axe(page), scheme).toEqual([]);
    }
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('topic radios stay and work', { tag: '@form' }, async ({ page }) => {
    test.skip(!FORM_ON, FORM_ONLY);
    await open(page, pathOf('page:contact', 'de-DE'));
    const form = page.locator('form[data-form="contact"]');
    await expect(form.getByRole('combobox')).toHaveCount(0);
    await expect(form.locator('input[name="intent"]')).toHaveCount(6);
    await form.locator('input[name="intent"][value="demo"]').check();
    await expect(form.locator('input[name="intent"][value="demo"]')).toBeChecked();
  });

  test('tabs show every panel; type filters still filter; the banner stays closed', async ({ page }) => {
    await open(page, pathOf('page:contact', 'de-DE'));
    await expect(page.locator('[data-consent-banner]')).toBeHidden();

    await open(page, pathOf('page:home', 'en-GB'));
    const panels = page.locator('[data-tabs] [data-panel]');
    expect(await panels.count()).toBeGreaterThan(1);
    for (const p of await panels.all()) await expect(p).toBeVisible();

    await open(page, pathOf('page:resources', 'de-DE'));
    await page.locator('.filters a[href="#type-guide"]').click();
    await expect(page.locator('#type-guide')).toBeVisible();
    for (const other of await page.locator('.listing-group:not(#type-guide)').all()) await expect(other).toBeHidden();
    await page.locator('.filters a[href="#all"]').click();
    for (const g of await page.locator('.listing-group').all()) await expect(g).toBeVisible();
  });
});

test.describe('consent banner', () => {
  test.use({ storageState: NO_CONSENT });

  test('appears from the bottom, covers 30 to 45 % of the view, equal answers', async ({ page }) => {
    for (const size of [
      { width: 320, height: 568 },
      { width: 390, height: 844 },
      { width: 768, height: 1024 },
      { width: 1366, height: 900 },
    ]) {
      await page.setViewportSize(size);
      await open(page, pathOf('page:home', 'de-DE'));
      const banner = page.getByRole('region', { name: msg('de-DE', 'consent.title') });
      await expect(banner).toBeVisible();
      await expect(banner).toHaveClass(/is-open/);
      await page.waitForTimeout(600);
      const box = (await banner.boundingBox())!;
      const share = box.height / size.height;
      expect(share, `${size.width}x${size.height}`).toBeGreaterThanOrEqual(0.3 - 0.005);
      // 320x568 is too short for 45 %: the text would have under 8rem next to the answers.
      if (size.height > 568) expect(share, `${size.width}x${size.height}`).toBeLessThanOrEqual(0.45 + 0.005);
      await expectBannerHeight(page, size.height, `${size.width}x${size.height}`);
      expect(Math.round(box.y + box.height)).toBe(size.height);
      const accept = banner.getByRole('button', { name: msg('de-DE', 'consent.accept') });
      const reject = banner.getByRole('button', { name: msg('de-DE', 'consent.reject') });
      await expect(accept).toBeVisible();
      await expect(reject).toBeVisible();
      const look = (l: typeof accept) => l.evaluate((el) => {
        const s = getComputedStyle(el);
        return [s.backgroundColor, s.color, s.fontSize, s.fontWeight, Math.round(el.getBoundingClientRect().height)].join(' ');
      });
      expect(await look(accept)).toBe(await look(reject));
      await expect(banner.getByRole('link', { name: msg('de-DE', 'consent.policy') })).toHaveAttribute('href', `${SITE_BASE}/${pathOf('page:cookies', 'de-DE')}`);
    }
  });

  // From the UX findings the owner approved in December 2026: the brand's cream in both themes. Its edge against light and dark
  // sections is measured in consent-look.spec.ts.
  test('colours: the cream of the brand on the light and on the dark theme', async ({ page }) => {
    for (const scheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme: scheme });
      await open(page, pathOf('page:home', 'en-GB'));
      const bannerBg = await page.locator('[data-consent-banner]').evaluate((el) => getComputedStyle(el).backgroundColor);
      expect(bannerBg, scheme).toBe('rgb(245, 242, 234)');
      expect(await axe(page), scheme).toEqual([]);
    }
  });

  test('reject stores the choice, publishes it, loads Tag Manager only after consent, and the footer link reopens', async ({ page, browserName }) => {
    const outside = await holdMeasurement(page);
    await open(page, pathOf('page:products', 'de-DE'));
    await page.evaluate(() => {
      (window as any).__events = [];
      window.addEventListener('consent:change', (e) => (window as any).__events.push((e as CustomEvent).detail));
    });
    expect(await page.evaluate(() => (window as any).consent)).toMatchObject({ decided: false, necessary: true, analytics: false, marketing: false });
    const banner = page.locator('[data-consent-banner]');
    await banner.getByRole('button', { name: msg('de-DE', 'consent.reject') }).click();
    await expect(banner).toBeHidden();
    const stored = JSON.parse((await page.evaluate((k) => localStorage.getItem(k), CONSENT_STORAGE_KEY))!);
    expect(stored).toMatchObject({ v: 1, analytics: false, marketing: false });
    expect(await page.evaluate(() => (window as any).consent)).toMatchObject({ decided: true, analytics: false, marketing: false });
    expect(await page.evaluate(() => (window as any).__events.length)).toBe(1);
    await expect(page.locator('[data-consent-status]')).toHaveText(msg('de-DE', 'consent.saved'));
    expect(outside, 'nothing from another host after "Reject all"').toEqual([]);
    await page.reload();
    await expect(banner).toBeHidden();
    // The footer link reopens the banner and moves focus to its heading.
    const link = page.locator('footer a[data-consent-open]');
    await expect(link).toHaveText(msg('de-DE', 'footer.cookieSettings'));
    await link.click();
    await expect(banner).toBeVisible();
    await expect(page.locator('#consent-title')).toBeFocused();
    // Settings: necessary is always on; analytics can be switched on alone.
    const toggle = banner.getByRole('button', { name: msg('de-DE', 'consent.settings') });
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(banner.locator('input[type="checkbox"][disabled]')).toBeChecked();
    await banner.locator('[data-consent-category="analytics"]').check();
    await banner.getByRole('button', { name: msg('de-DE', 'consent.save') }).click();
    await expect(banner).toBeHidden();
    await expect(link).toBeFocused();
    expect(await page.evaluate(() => (window as any).consent)).toMatchObject({ decided: true, analytics: true, marketing: false });
    // Accept all from the reopened banner.
    await link.click();
    await expect(banner.locator('[data-consent-category="analytics"]')).toBeChecked();
    await banner.getByRole('button', { name: msg('de-DE', 'consent.accept') }).click();
    expect(await page.evaluate(() => (window as any).consent)).toMatchObject({ analytics: true, marketing: true });
    // Owner's decision, 26 Dec 2026: Tag Manager loads once, after analytics was allowed. The stand-in
    // script of holdMeasurement sets no cookie.
    await expect.poll(() => outside, browserName).toEqual([`https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}`]);
    expect(await page.context().cookies()).toEqual([]);
  });

  test('keyboard reaches the answers through the second skip link; 200 % text keeps reflow', async ({ page, browserName }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, pathOf('page:home', 'tr-TR'));
    // The banner sits after the main content; the second skip link leads to it (consent-order.spec.ts).
    await page.keyboard.press(tabKey(browserName));
    await page.keyboard.press(tabKey(browserName));
    await expect(page.locator('[data-consent-skip]')).toBeFocused();
    await page.keyboard.press('Enter');
    await page.keyboard.press(tabKey(browserName));
    const first = await page.evaluate(() => document.activeElement?.closest('[data-consent-banner]') !== null);
    expect(first).toBe(true);
    await page.evaluate(() => (document.documentElement.style.fontSize = '200%'));
    await page.waitForTimeout(600);
    expect(await pageOverflow(page), await widestElements(page)).toBeLessThanOrEqual(0);
    const banner = page.locator('[data-consent-banner]');
    // With 200 % text this screen cannot hold the answers and enough text at once, so the whole banner
    // scrolls and the answers follow the text (consent-room.spec.ts).
    const reject = banner.getByRole('button', { name: msg('tr-TR', 'consent.reject') });
    await reject.scrollIntoViewIfNeeded();
    await expect(reject).toBeInViewport({ ratio: 0.97 });
  });

  test('reduced motion: the banner appears without a transition longer than 1 ms', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await open(page, pathOf('page:home', 'de-DE'));
    const durations = await page.locator('[data-consent-banner]').evaluate((el) => getComputedStyle(el).transitionDuration.split(',').map((d) => parseFloat(d) * (d.includes('ms') ? 1 : 1000)));
    for (const d of durations) expect(d).toBeLessThanOrEqual(1);
  });
});

test.describe('content sections', () => {
  test('comparison table, FAQ accordion and tabs work by keyboard', async ({ page, browserName }) => {
    await open(page, pathOf('page:products', 'en-GB'));
    const table = page.locator('[data-section="compare"] table');
    await expect(table).toBeVisible();
    expect(await table.locator('tbody th[scope="row"]').count()).toBeGreaterThanOrEqual(8);
    expect(await table.locator('thead th').count()).toBe(5);
    // The product FAQ is sample content (26 Dec 2026); the trust centre FAQ is real.
    await open(page, pathOf('page:trust', 'en-GB'));
    const summary = page.locator('[data-section="faq"] summary').first();
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('[data-section="faq"] details').first()).toHaveAttribute('open', '');
    await page.keyboard.press(' ');
    await expect(page.locator('[data-section="faq"] details').first()).not.toHaveAttribute('open', '');

    await open(page, pathOf('page:home', 'de-DE'));
    const tabs = page.locator('[data-tabs] [role="tab"]');
    expect(await tabs.count()).toBeGreaterThan(2);
    await tabs.first().focus();
    await page.keyboard.press('ArrowRight');
    await expect(tabs.nth(1)).toBeFocused();
    await expect(tabs.nth(1)).toHaveAttribute('aria-selected', 'true');
    const panelId = await tabs.nth(1).getAttribute('aria-controls');
    await expect(page.locator(`#${panelId}`)).toBeVisible();
    await expect(page.locator(`#${panelId}`)).toHaveAttribute('role', 'tabpanel');
    await expect(page.locator('[data-tabs] [data-panel]:not([hidden])')).toHaveCount(1);
    await page.keyboard.press('End');
    await expect(tabs.last()).toBeFocused();
    await page.keyboard.press('ArrowRight');
    await expect(tabs.first()).toBeFocused();
    expect(browserName).toBeTruthy();
  });

  test('every section type appears on the site and FAQ sections reach the structured data', async ({ page }) => {
    const seen = new Set<string>();
    // Pages and sections that hold only sample content are not built (26 Dec 2026). The step, quote,
    // figure and logo sections exist only there today, so they are not expected on the built site.
    const keys = ['page:home', 'page:products', 'page:services', 'page:customers', 'page:trust', 'page:investors', 'page:careers', 'page:company'];
    for (const key of keys.filter((k) => routeOf(k, 'de-DE'))) {
      await open(page, pathOf(key, 'de-DE'));
      for (const type of await page.locator('[data-section]').evaluateAll((els) => els.map((e) => e.getAttribute('data-section')))) seen.add(type!);
    }
    for (const type of ['icons', 'faq', 'bento', 'compare', 'statusboard', 'tabs']) expect(seen.has(type), type).toBe(true);
    await open(page, pathOf('page:trust', 'en-GB'));
    const graph = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)['@graph'];
    const node = graph.find((n: any) => n['@type'] === 'FAQPage');
    expect(node?.mainEntity?.length).toBeGreaterThanOrEqual(4);
  });
});

test.describe('listing pages', () => {
  // Services and customer stories are sample content and are not built (26 Dec 2026).
  const LISTINGS = ['page:products', 'page:services', 'page:solutions', 'page:customers', 'page:resources'].filter((k) => routeOf(k, 'de-DE'));

  test('card grids show 3 columns wide, 2 on tablets, 1 on phones', async ({ page }) => {
    for (const [width, cols] of [
      [1366, 3],
      [768, 2],
      [390, 1],
    ] as const) {
      await page.setViewportSize({ width, height: 900 });
      for (const key of LISTINGS) {
        await open(page, pathOf(key, 'de-DE'));
        const n = await page.locator('.listing .grid-3').first().evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').filter(Boolean).length);
        expect(n, `${key} at ${width}`).toBe(cols);
      }
    }
  });

  test('each page type has its own character', async ({ page }) => {
    await open(page, pathOf('page:products', 'de-DE'));
    await expect(page.locator('.listing .card--feature[data-record="product:idp-pass"]')).toBeVisible();
    // The outcome figure of a solution tile and the customer stories are sample content (26 Dec 2026).
    await open(page, pathOf('page:solutions', 'de-DE'));
    expect(await page.locator('.listing .card--tile').count()).toBeGreaterThanOrEqual(4);
    await expect(page.locator('.listing .card--tile .card-figure')).toHaveCount(0);
    if (routeOf('page:customers', 'de-DE')) {
      await open(page, pathOf('page:customers', 'de-DE'));
      expect(await page.locator('.listing .card--story').count()).toBeGreaterThan(0);
    }
    await open(page, pathOf('page:resources', 'de-DE'));
    await expect(page.locator('.listing .card--feature[data-record="resource:connect-oidc"]')).toBeVisible();
    await expect(page.locator('.filters a.chip-link')).not.toHaveCount(0);
    await open(page, pathOf('page:news', 'de-DE'));
    await expect(page.locator('.listing .card--feature')).toHaveCount(1);
    // Invented news is not built (26 Dec 2026): the timeline lists every published item after the first.
    const news = ROUTES.filter((r) => r.type === 'resource' && r.locale === 'de-DE' && RECORDS.some((x: any) => x.id === r.recordId && x.kind === 'news')).length;
    await expect(page.locator('.timeline-list > li time')).toHaveCount(Math.max(news - 1, 0));
    await open(page, pathOf('page:careers', 'de-DE'));
    const jobs = ROUTES.filter((r) => r.type === 'job' && r.locale === 'de-DE').length;
    if (jobs) {
      await expect(page.locator('.roles tbody tr')).toHaveCount(jobs);
      await expect(page.locator('.roles thead th')).toHaveCount(4);
    } else {
      // Every job advert is sample content today: one true sentence, no empty table.
      await expect(page.locator('.roles-block table')).toHaveCount(0);
      await expect(page.locator('.roles-block p')).toHaveText(msg('de-DE', 'listing.empty'));
    }
  });
});

test.describe('human sitemap', () => {
  for (const { code } of LOCALES) {
    test(`${code}: five groups with heading, text and true page counts`, async ({ page }) => {
      await page.setViewportSize({ width: 1366, height: 900 });
      await open(page, pathOf('page:site_map', code));
      const groups = page.locator('[data-sitemap] .sitemap-group');
      await expect(groups).toHaveCount(5);
      let total = 0;
      for (const g of await groups.all()) {
        await expect(g.locator('h2')).toHaveCount(1);
        await expect(g.locator('p.muted')).not.toBeEmpty();
        const links = await g.locator('a').count();
        expect(Number(await g.locator('[data-count]').getAttribute('data-count'))).toBe(links);
        total += links;
      }
      const published = ROUTES.filter((r) => r.locale === code && r.key !== 'page:thank_you').length;
      expect(total).toBe(published);
      expect(await page.locator('.sitemap-groups').evaluate((el) => getComputedStyle(el).columnCount)).toBe('3');
      await page.setViewportSize({ width: 320, height: 568 });
      expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    });
  }
});

test.describe('legal pages', () => {
  // The legal notice shows the company data the owner gave (26 Dec 2026) and a lawyer reviewed (28 Dec 2026):
  // name, address, tax details and contact. Register and representation data stay out until the owner supplies them.
  test('the legal notice shows the tax details and no register or representation section; every footer links it', async ({ page }) => {
    for (const { code } of LOCALES) {
      await open(page, pathOf('page:home', code));
      const link = page.locator(`footer nav.bottom a[href="${SITE_BASE}/${pathOf('page:impressum', code)}"]`);
      await expect(link).toBeVisible();
      await link.click();
      await expect(page.locator('main h1')).toHaveText(RECORDS.find((r: any) => r.id === 'impressum')!.t[code].title);
      const main = page.locator('main');
      await expect(main).toContainText(COMPANY.tax_office);
      await expect(main).toContainText(COMPANY.tax_number);
      const text = await main.innerText();
      for (const banned of [/Umsatzsteuer|Registereintrag|Registernummer|HRB|Vertreten durch/, /VAT|Register entry|Represented by/, /Sicil|temsil/i]) expect(text, code).not.toMatch(banned);
    }
  });

  test('privacy links the cookie policy', async ({ page }) => {
    for (const { code } of LOCALES) {
      await open(page, pathOf('page:privacy', code));
      await expect(page.locator(`main a[href="${SITE_BASE}/${pathOf('page:cookies', code)}"]`).first()).toBeVisible();
    }
  });

  test('the cookie policy lists the services in use, GDPR and KVKK, and no unused service', async ({ page }) => {
    const record: any = RECORDS.find((r: any) => r.id === 'cookies');
    expect(record.legal_draft).toBe(false);
    expect(record.demo).toBe(true);
    for (const { code } of LOCALES) {
      const route = routeOf('page:cookies', code);
      if (!route) continue;
      await open(page, route.path);
      const main = page.locator('main');
      const text = await main.innerText();
      for (const part of ['Google Tag Manager', 'Google Analytics 4', 'Yandex Metrica', 'Microsoft Clarity', 'KVKK']) expect(text, `${code} ${part}`).toContain(part);
      expect(text).toMatch(/DSGVO|GDPR/);
      // One table for the necessary entries and one for each measurement service.
      expect(await main.locator('table').count()).toBe(4);
      const cells = await main.locator('table td:first-child code').allInnerTexts();
      for (const name of ['idpass-consent', 'idpass-theme', '_ga', '_ga_<container-id>', '_ym_uid', '_ym_d', '_ym_isad', '_ym_visorc', '_clck', '_clsk']) expect(cells, `${code} ${name}`).toContain(name);
      // The owner wants only real data: services the site does not use are not described.
      for (const unused of [/Criteo/, /AdRoll/, /Taboola/, /Meta (Business )?Pixel|Meta-Pixel|Meta pikseli/, /_fbp|cto_bundle|__adroll|t_gid/]) expect(text, `${code} ${unused}`).not.toMatch(unused);
      // The footer link that withdraws consent is named in the policy.
      expect(text, code).toContain(msg(code, 'footer.cookieSettings'));
    }
  });
});

test.describe('AtonotA investor story', () => {
  test('investor relations, company and news name AtonotA and link its site', async ({ page }) => {
    for (const { code, prefix } of LOCALES) {
      // The investor page and the funding news are sample content and are not built (26 Dec 2026).
      for (const key of ['page:investors', 'page:company', 'resource:news-funding-round'].filter((k) => routeOf(k, code))) {
        await open(page, pathOf(key, code));
        await expect(page.locator('main')).toContainText('AtonotA');
        await expect(page.locator(`main a[href="${EXTERNAL_LINKS.atonota}/${prefix}"]`).first()).toBeVisible();
      }
    }
  });
});
