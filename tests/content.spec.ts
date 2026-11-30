import { readdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { LEGAL_PAGES, NAV_GROUPS, PAGES, groupPages } from '../src/data/pages.mjs';
import { REQUIREMENTS, ROADMAP, STATUS_LABEL, VALUE_PROPS } from '../src/data/status.mjs';
import {
  API_HOST,
  CORECORE,
  GUIDELINE,
  LOGIN_HOST,
  PRODUCT_NAME,
  REPOS,
  SECURITY_REPORTING_OPEN,
  SECURITY_REPORT_URL,
  requirementUrl,
} from '../src/site.config.mjs';
import { ALL_PATHS, open } from './helpers';

// Content checks read the built pages. One engine is enough: the text does not depend on the engine.
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'chromium', 'Content is engine independent.');
});

const mainText = (page: Page) => page.locator('main').innerText();
const ALLOWED_STATUS = new Set(Object.values(STATUS_LABEL));

test.describe('home page', () => {
  test('says the product is not live, near the top', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, '');
    const notice = page.locator('main [data-not-live]').first();
    await expect(notice).toBeVisible();
    await expect(notice).toContainText('henüz canlıda değil');
    const top = await notice.evaluate((el) => el.getBoundingClientRect().top + scrollY);
    expect(top, 'notice within the first screens').toBeLessThan(1800);
  });

  test('lists the seven value propositions with honest statuses', async ({ page }) => {
    await open(page, '');
    const cards = page.locator('[data-value-prop]');
    await expect(cards).toHaveCount(7);
    for (const [i, prop] of VALUE_PROPS.entries()) {
      const card = cards.nth(i);
      await expect(card.getByRole('heading')).toHaveText(prop.title);
      await expect(card.locator('.status')).toHaveText(STATUS_LABEL[prop.status as keyof typeof STATUS_LABEL]);
      await expect(card).toContainText(prop.req);
    }
    // The guideline marks none of the seven as done.
    await expect(cards.locator('.status', { hasText: STATUS_LABEL.ready })).toHaveCount(0);
  });

  test('explains that signing in is not permission', async ({ page }) => {
    await open(page, '');
    await expect(page.getByRole('heading', { name: 'Giriş yetki değildir' })).toBeVisible();
  });

  test('shows the sign-in in four ordered steps', async ({ page }) => {
    await open(page, '');
    const steps = page.locator('#dort-adim ol.steps > li');
    await expect(steps).toHaveCount(4);
  });

  test('sends each audience to its own group', async ({ page }) => {
    await open(page, '');
    for (const group of NAV_GROUPS) {
      const block = page.locator(`[data-audience="${group.id}"]`);
      await expect(block).toBeVisible();
      for (const p of groupPages(group.id)) await expect(block.locator(`a[href$="/${p.path}"]`)).toHaveCount(1);
    }
  });
});

test.describe('honest statuses everywhere', () => {
  test('every status badge uses one of the three labels', async ({ page }) => {
    for (const path of ALL_PATHS) {
      await open(page, path);
      const labels = await page.locator('main .status').allInnerTexts();
      for (const label of labels) expect(ALLOWED_STATUS.has(label.trim()), `"${label}" on "${path}"`).toBe(true);
    }
  });

  test('the ready label appears only for work the guideline marks as done', async ({ page }) => {
    const readyReqs = new Set(REQUIREMENTS.filter((r) => r.status === 'ready').map((r) => r.id));
    for (const path of ALL_PATHS) {
      await open(page, path);
      const owners = await page.locator('main [data-req]').evaluateAll((els) =>
        els.map((el) => ({ req: (el as HTMLElement).dataset.req ?? '', status: el.querySelector('.status')?.textContent?.trim() ?? '' })),
      );
      for (const o of owners) if (o.status === 'Hazır') expect(readyReqs.has(o.req), `${o.req} ready on "${path}"`).toBe(true);
    }
  });

  test('no page gives a time estimate', async ({ page }) => {
    const pattern = /\b\d+\s*(hafta|haftada|haftalık|ay içinde|ay sonra|aylık)\b|story point|sprint|\bQ[1-4]\b|çeyrek|tahmini (süre|tarih)/i;
    for (const path of ALL_PATHS) {
      await open(page, path);
      expect(pattern.exec(await mainText(page))?.[0] ?? '', `time estimate on "${path}"`).toBe('');
    }
  });

  test('no page carries a form, an e-mail address or a phone link', async ({ page }) => {
    for (const path of ALL_PATHS) {
      await open(page, path);
      await expect(page.locator('form, input, textarea, select'), `form on "${path}"`).toHaveCount(0);
      await expect(page.locator('a[href^="mailto:"], a[href^="tel:"]'), `contact link on "${path}"`).toHaveCount(0);
      expect(/[\w.+-]+@[\w-]+\.[\w.]+/.exec(await mainText(page))?.[0] ?? '', `e-mail on "${path}"`).toBe('');
    }
  });

  test('outside links point only to known hosts', async ({ page }) => {
    const allowed = new Set(['github.com', 'docs.github.com', 'karacaismail.github.io', 'atonota.github.io']);
    for (const path of ALL_PATHS) {
      await open(page, path);
      const hrefs = await page.locator('a[href^="http"]').evaluateAll((els) => els.map((a) => (a as HTMLAnchorElement).href));
      for (const href of hrefs) expect(allowed.has(new URL(href).host), `${href} on "${path}"`).toBe(true);
    }
  });
});

test.describe('customer pages', () => {
  test('pricing names no price, unit or currency', async ({ page }) => {
    await open(page, 'fiyatlandirma/');
    const text = (await mainText(page)).replace(/\bG-\d+\b/g, '').replace(/\bP\d\b/g, '');
    expect(/\d/.exec(text)?.[0] ?? '', 'a digit in the pricing text').toBe('');
    expect(/[₺$€£]|\b(TL|TRY|USD|EUR|lira|dolar|euro)\b/i.exec(text)?.[0] ?? '', 'a currency').toBe('');
    await expect(page.locator('main')).toContainText('Plan, fiyat ve ölçü birimi');
  });

  test('contact page says no customer channel is open and invents none', async ({ page }) => {
    await open(page, 'iletisim/');
    await expect(page.locator('main')).toContainText('henüz açılmadı');
  });

  test('enterprise page covers enforced sign-in, linking and separate organisations', async ({ page }) => {
    await open(page, 'kurumsal/');
    for (const id of ['sirket-girisi', 'hesap-baglama', 'ayri-kuruluslar']) await expect(page.locator(`main #${id}`)).toBeVisible();
    await expect(page.locator('#hesap-baglama ol li')).toHaveCount(5);
  });

  test('FAQ answers are honest and many', async ({ page }) => {
    await open(page, 'sss/');
    const count = await page.locator('main details').count();
    expect(count).toBeGreaterThanOrEqual(8);
    await expect(page.locator('main')).toContainText('canlıda değil');
  });
});

test.describe('developer pages', () => {
  test('how it works names both configured addresses, Keycloakify and the corecore link', async ({ page }) => {
    await open(page, 'nasil-calisir/');
    const main = page.locator('main');
    await expect(main.locator('code', { hasText: LOGIN_HOST }).first()).toBeVisible();
    await expect(main.locator('code', { hasText: API_HOST }).first()).toBeVisible();
    await expect(main).toContainText('OIDC');
    await expect(main).toContainText('Keycloakify');
    await expect(main.locator('figure.flow svg')).toHaveAttribute('aria-hidden', 'true');
    await expect(main.locator('figure.flow ol > li')).not.toHaveCount(0);
    await expect(main.locator(`a[href="${CORECORE.dev.url}"]`).first()).toBeVisible();
  });

  test('developer guide reads the address from configuration and lists the repositories', async ({ page }) => {
    await open(page, 'gelistiriciler/');
    const main = page.locator('main');
    await expect(main.locator('.code-block')).not.toHaveCount(0);
    await expect(main.locator('.code-block').first()).toContainText('process.env');
    for (const repo of [REPOS.product, REPOS.current, REPOS.corecore]) await expect(main.locator(`a[href="${repo.url}"]`).first()).toBeVisible();
    await expect(main).toContainText('MIT');
  });

  test('documents hub links the guideline pages and every requirement', async ({ page }) => {
    await open(page, 'belgeler/');
    for (const url of [GUIDELINE.productPage, GUIDELINE.promoDraft, GUIDELINE.requirements, GUIDELINE.roadmap]) {
      await expect(page.locator(`main a[href="${url}"]`).first()).toBeVisible();
    }
    for (const r of REQUIREMENTS) await expect(page.locator(`main a[href="${requirementUrl(r.id)}"]`)).toHaveCount(1);
  });

  test('roadmap shows done, in progress and not started from the data', async ({ page }) => {
    await open(page, 'yol-haritasi/');
    const groups = [
      ['bitti', ROADMAP.ready, STATUS_LABEL.ready],
      ['suruyor', ROADMAP.progress, STATUS_LABEL.progress],
      ['baslamadi', ROADMAP.planned, STATUS_LABEL.planned],
    ] as const;
    for (const [id, rows, label] of groups) {
      const items = page.locator(`#${id} [data-req]`);
      await expect(items).toHaveCount(rows.length);
      await expect(items.locator('.status', { hasText: label })).toHaveCount(rows.length);
    }
  });

  test('security page explains reporting and links security.txt', async ({ page }) => {
    await open(page, 'guvenlik/');
    const main = page.locator('main');
    await expect(main.locator(`a[href="${SECURITY_REPORT_URL}"]`)).toHaveCount(1);
    await expect(main.locator('a[href$=".well-known/security.txt"]')).toHaveCount(1);
    await expect(main).toContainText(REPOS.product.name);
    await expect(main.locator('[data-reporting-closed]')).toHaveCount(SECURITY_REPORTING_OPEN ? 0 : 1);
  });

  test('licence page separates MIT, Apache-2.0 and forks', async ({ page }) => {
    await open(page, 'lisans/');
    const main = page.locator('main');
    await expect(main).toContainText('MIT');
    await expect(main).toContainText('Apache-2.0');
    await expect(main.locator('#catallar')).toBeVisible();
  });
});

test.describe('legal drafts', () => {
  for (const p of LEGAL_PAGES) {
    test(`"${p.path}" says at the top that it awaits a lawyer`, async ({ page }) => {
      await open(page, p.path);
      const banner = page.locator('main [data-draft]');
      await expect(banner).toHaveText(/Taslak: hukukçu onayı bekliyor/);
      // The banner comes before the first section heading of the text.
      const before = await page.evaluate(() => {
        const b = document.querySelector('main [data-draft]');
        const h = document.querySelector('main h2');
        return !!b && (!h || !!(b.compareDocumentPosition(h) & Node.DOCUMENT_POSITION_FOLLOWING));
      });
      expect(before).toBe(true);
    });
  }

  test('privacy and cookie drafts say the site sets no cookie and measures nothing', async ({ page }) => {
    await open(page, 'yasal/cerez/');
    await expect(page.locator('main')).toContainText('çerez kullanmaz');
    await open(page, 'yasal/gizlilik/');
    await expect(page.locator('main')).toContainText('ölçüm');
    expect(await page.evaluate(() => document.cookie)).toBe('');
  });
});

test.describe('footer', () => {
  test('reaches both groups, legal drafts, security, licence, GitHub, the guideline and corecore', async ({ page }) => {
    await open(page, 'ozellikler/');
    const footer = page.locator('footer.site-footer');
    for (const p of PAGES.filter((x) => x.group || x.legal)) await expect(footer.locator(`a[href$="/${p.path}"]`).first()).toBeAttached();
    for (const url of [REPOS.product.url, GUIDELINE.url, CORECORE.dev.url, CORECORE.app.url]) {
      await expect(footer.locator(`a[href="${url}"]`)).toHaveCount(1);
    }
  });
});

test.describe('brand independence', () => {
  test('names, domains and outside addresses live only in site.config.mjs', async () => {
    test.skip(test.info().project.name !== 'chromium', 'Static check.');
    const root = new URL('../src/', import.meta.url).pathname;
    const files: string[] = [];
    const walk = async (dir: string) => {
      for (const entry of await readdir(dir, { withFileTypes: true })) {
        const full = join(dir, entry.name);
        if (entry.isDirectory()) await walk(full);
        else if (['.astro', '.ts', '.mjs', '.js'].includes(extname(entry.name)) && entry.name !== 'site.config.mjs') files.push(full);
      }
    };
    await walk(root);
    const banned = [PRODUCT_NAME, 'idpass.dev', 'github.com', 'github.io', 'atonota/', 'metafrappe'];
    const problems: string[] = [];
    for (const file of files) {
      // Comments may name the product; code and markup may not.
      const code = (await readFile(file, 'utf8'))
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/<!--[\s\S]*?-->/g, '')
        .replace(/(^|[^:'"`])\/\/.*$/gm, '$1');
      for (const word of banned) if (code.includes(word)) problems.push(`${file.replace(root, 'src/')}: ${word}`);
    }
    expect(problems).toEqual([]);
  });
});
