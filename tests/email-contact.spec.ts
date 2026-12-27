import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { LOCALES } from '../src/i18n/locales.mjs';
import { COMPANY, PRODUCT_NAME } from '../src/site.config.mjs';
import { ROUTES, msg, open, pageOverflow, pathOf } from './helpers';
import { FORM_ON, JOB_KEY, MAIL_ONLY, anyPathOf } from './form-state';

// Owner's decision, 27 Dec 2026: while no form endpoint is set, the site shows its e-mail address in
// place of every form. A form that sends nothing and still thanks the visitor must never come back.
const MAIL = COMPANY.support_email;
const INTENTS = ['sales', 'demo', 'partnership', 'supplier', 'media', 'general'];
const FORM = 'form[data-form]';

/** Address and subject of an e-mail link, decoded. */
async function mailOf(link: import('@playwright/test').Locator) {
  const url = new URL((await link.getAttribute('href'))!);
  expect(url.protocol).toBe('mailto:');
  return { to: url.pathname, subject: new URLSearchParams(url.search.replace(/\+/g, '%2B')).get('subject') ?? '' };
}

/** The e-mail panel that stands where the form of this page would be. */
async function expectPanel(page: Page, locale: string, title: string) {
  await expect(page.locator(FORM)).toHaveCount(0);
  const panel = page.locator('[data-mail-panel]');
  await expect(panel.getByRole('heading', { level: 2 })).toHaveText(msg(locale, title));
  const link = panel.locator('a[href^="mailto:"]');
  await expect(link).toHaveCount(1);
  await expect(link).toHaveText(MAIL);
  const mail = await mailOf(link);
  expect(mail.to).toBe(MAIL);
  expect(mail.subject.startsWith(`${PRODUCT_NAME}: `), mail.subject).toBe(true);
  return { panel, mail };
}

test.describe('contact page without a form endpoint', () => {
  test.skip(FORM_ON, MAIL_ONLY);

  for (const l of LOCALES) {
    test(`${l.code}: the address is text and an e-mail link in the first view at 320 px`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 640 });
      await open(page, pathOf('page:contact', l.code));
      await expect(page.locator(FORM)).toHaveCount(0);
      const link = page.locator('main a[href^="mailto:"]').first();
      await expect(link).toHaveText(MAIL);
      const box = (await link.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.y + box.height, 'bottom edge of the address').toBeLessThanOrEqual(640);
      expect((await mailOf(link)).to).toBe(MAIL);
    });
  }

  for (const size of [{ width: 640, height: 320 }, { width: 568, height: 320 }]) {
    test(`${size.width}x${size.height}: the whole address button is in the first view, with and without a subject`, async ({ page }) => {
      await page.setViewportSize(size);
      for (const l of LOCALES) {
        for (const query of ['', '?intent=sales', '?intent=sales&product_id=organisations']) {
          await open(page, `${pathOf('page:contact', l.code)}${query}`);
          if (query) await expect(page.locator('[data-mail-context]')).toBeVisible();
          const box = (await page.locator('main a[href^="mailto:"]').first().boundingBox())!;
          expect(box.height).toBeGreaterThanOrEqual(44);
          expect(box.y + box.height, `${l.code} ${query}`).toBeLessThanOrEqual(size.height);
        }
      }
    });
  }

  test('the page the visitor came from sets the subject and shows it', async ({ page }) => {
    const path = pathOf('page:contact', 'en-GB');
    const link = page.locator('main a[href^="mailto:"]').first();
    const context = page.locator('[data-mail-context]');
    await open(page, `${path}?intent=sales&product_id=organisations`);
    const topic = 'Organisations';
    await expect(context).toBeVisible();
    await expect(context).toContainText(msg('en-GB', 'contact.intent.sales'));
    await expect(context).toContainText(topic);
    // The page asks for a "topic" below, so the product line has its own name.
    await expect(context).toContainText(`Product, service or solution: `);
    expect((await mailOf(link)).subject).toMatch(new RegExp(`^${PRODUCT_NAME}: ${msg('en-GB', 'contact.intent.sales')}, .*${topic}`));
    // The topics further down keep their own subject and carry the same product name.
    const links = page.locator('[data-mail-topic]');
    await expect(links).toHaveCount(INTENTS.length);
    for (const [i, intent] of INTENTS.entries()) {
      expect((await mailOf(links.nth(i))).subject).toMatch(new RegExp(`^${PRODUCT_NAME}: ${msg('en-GB', `contact.intent.${intent}`)}, .*${topic}$`));
    }
    // Unknown values from the address never reach the page or the subject.
    await open(page, `${path}?intent=%3Cb%3Ex&product_id=nope`);
    await expect(context).toBeHidden();
    expect(await link.getAttribute('href')).toBe(`mailto:${MAIL}`);
    for (const [i, intent] of INTENTS.entries()) expect((await mailOf(links.nth(i))).subject).toBe(`${PRODUCT_NAME}: ${msg('en-GB', `contact.intent.${intent}`)}`);
  });

  test('what to do when no e-mail program opens stands before the topics', async ({ page }) => {
    for (const l of LOCALES) {
      await open(page, pathOf('page:contact', l.code));
      const note = page.getByText(msg(l.code, 'mail.fallbackAddress').replace('{address}', MAIL));
      await expect(note).toHaveCount(1);
      const y = (await note.boundingBox())!;
      expect(y.y + y.height).toBeLessThanOrEqual((await page.locator('[data-mail-topic]').first().boundingBox())!.y);
    }
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test.skip(FORM_ON, MAIL_ONLY);

  test('every topic on the contact page is an e-mail link with its subject filled in', async ({ page }) => {
    for (const l of LOCALES) {
      await page.setViewportSize({ width: 320, height: 640 });
      await open(page, pathOf('page:contact', l.code));
      await expect(page.locator('main a[href^="mailto:"]').first()).toHaveText(MAIL);
      const links = page.locator('[data-mail-topic]');
      await expect(links).toHaveCount(INTENTS.length);
      for (const [i, intent] of INTENTS.entries()) {
        await expect(links.nth(i)).toBeVisible();
        await expect(links.nth(i)).toHaveAccessibleName(new RegExp(msg(l.code, `contact.intent.${intent}`)));
        expect(await mailOf(links.nth(i))).toEqual({ to: MAIL, subject: `${PRODUCT_NAME}: ${msg(l.code, `contact.intent.${intent}`)}` });
      }
    }
  });
});

test.describe('other pages without a form endpoint', () => {
  test.skip(FORM_ON, MAIL_ONLY);

  test('the privacy notice describes contact by e-mail and no form that sends', async ({ page }) => {
    const notice: Record<string, { heading: string; noForm: string }> = {
      'de-DE': { heading: 'Kontakt per E-Mail', noForm: 'Auf dieser Website gibt es derzeit kein Formular.' },
      'en-GB': { heading: 'Contact by email', noForm: 'There is no form on this website today.' },
      'tr-TR': { heading: 'E-posta ile iletişim', noForm: 'Bu sitede bugün form yoktur.' },
    };
    for (const l of LOCALES) {
      await open(page, pathOf('page:privacy', l.code));
      await expect(page.getByRole('heading', { level: 2, name: notice[l.code].heading, exact: true })).toBeVisible();
      await expect(page.locator('main')).toContainText(notice[l.code].noForm);
      await expect(page.getByRole('heading', { level: 2, name: /^(Formulare|Forms|Formlar)$/ })).toHaveCount(0);
    }
  });

  test('the support page shows the address in place of the form', async ({ page }) => {
    for (const l of LOCALES) {
      await page.setViewportSize({ width: 320, height: 640 });
      await open(page, pathOf('page:support', l.code));
      await expectPanel(page, l.code, 'form.supportTitle');
      expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    }
  });

  test('the thank-you page stays, names the address and says that it takes no message', async ({ page }) => {
    const none: Record<string, RegExp> = { 'de-DE': /nimmt keine Nachricht entgegen/, 'en-GB': /does not take messages/, 'tr-TR': /Bu sayfa mesaj almaz/ };
    for (const l of LOCALES) {
      await open(page, pathOf('page:thank_you', l.code));
      await expect(page.locator('main')).toContainText(none[l.code]);
      await expect(page.locator(`main a[href="mailto:${MAIL}"]`)).toHaveText(MAIL);
    }
  });

  test('pages without a form neither fetch nor preload the form module', async ({ page }) => {
    const seen: string[] = [];
    page.on('request', (r) => seen.push(r.url()));
    for (const key of ['page:home', 'page:contact', 'page:support']) {
      await open(page, pathOf(key, 'de-DE'));
      await page.waitForLoadState('networkidle');
      expect(await page.locator('script[src*="Form.astro"], link[href*="Form.astro"], link[rel="modulepreload"]').count(), key).toBe(0);
    }
    expect(seen.some((u) => u.includes('Base.astro')), 'the shared module is fetched, so names are readable here').toBe(true);
    expect(seen.filter((u) => u.includes('Form.astro'))).toEqual([]);
  });

  test('no page has a form that sends nothing, names a contact form or leads to the thank-you page', async ({ page }, info) => {
    test.skip(info.project.name !== 'chromium', 'Content is engine independent.');
    // The privacy and cookie pages are legal texts; the owner changes them.
    const LEGAL = ['page:privacy', 'page:cookies'];
    const NAMED = /Kontaktformular|contact form|(iletişim|tedarikçi|ortaklığı) form/i;
    const problems: string[] = [];
    for (const route of ROUTES) {
      await open(page, route.path);
      if (await page.locator(FORM).count()) problems.push(`${route.path}: form`);
      // The page's own language list points at itself.
      if (route.key !== 'page:thank_you' && (await page.locator(`a[href$="/${pathOf('page:thank_you', route.locale)}"]`).count())) problems.push(`${route.path}: link to the thank-you page`);
      const text = (await page.locator('main').textContent()) ?? '';
      if (!LEGAL.includes(route.key) && NAMED.test(text)) problems.push(`${route.path}: ${NAMED.exec(text)![0]}`);
    }
    expect(problems).toEqual([]);
  });
});

test('no page promises an anonymous report, and Turkish boxes say "siz"', () => {
  const PROMISE = /auch anonym bleiben|stay anonymous there|adınızı vermeden de|können Sie vertraulich über das \[Hinweis|in confidence through \[Speak up|gizlilik içinde bildirebilirsiniz/;
  for (const page of ['governance', 'suppliers', 'speak_up']) {
    for (const l of LOCALES) expect(readFileSync(`src/content/pages/${page}/${l.code}.md`, 'utf8'), `${page} ${l.code}`).not.toMatch(PROMISE);
  }
  expect(['form.supportTitle', 'form.speakUpTitle', 'form.applyTitle', 'form.consentLink'].map((k) => msg('tr-TR', k))).toEqual(['Destek isteyin', 'Bildirim yapın', 'Hemen başvurun', 'Gizlilik bildirimini okuyun']);
  expect(msg('tr-TR', 'contact.technicalLink')).toMatch(/ gidin$/);
  expect(msg('tr-TR', 'contact.securityLink')).toMatch(/ gidin$/);
});

// Sample pages: only the dev server shows them (npm run test:form).
test.describe('sample pages in the e-mail state', { tag: '@sample' }, () => {
  test.skip(!FORM_ON, 'Sample pages need the dev server: run "npm run test:form".');

  test('speak up shows the address and says that an e-mail is not anonymous', async ({ page }) => {
    const honest: Record<string, RegExp> = { 'de-DE': /nicht anonym/, 'en-GB': /not anonymous/, 'tr-TR': /isimsiz olmaz/ };
    const promise = /auf Wunsch anonym|if you wish, anonymously|isterseniz adınızı vermeden/;
    for (const l of LOCALES) {
      await page.setViewportSize({ width: 320, height: 640 });
      await open(page, anyPathOf('page:speak_up', l.code));
      const { panel } = await expectPanel(page, l.code, 'form.speakUpTitle');
      await expect(panel).toContainText(honest[l.code]);
      await expect(page.locator('main')).not.toContainText(promise);
      expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    }
  });

  test('a job advert shows the address, and the subject names the job', async ({ page }) => {
    for (const l of LOCALES) {
      await page.setViewportSize({ width: 320, height: 640 });
      await open(page, anyPathOf(JOB_KEY, l.code));
      const { mail } = await expectPanel(page, l.code, 'form.applyTitle');
      expect(mail.subject).toContain((await page.locator('h1').innerText()).replace(/\s+/g, ' ').replace(/\u00ad/g, '').trim());
      expect(await pageOverflow(page)).toBeLessThanOrEqual(0);
    }
  });
});
