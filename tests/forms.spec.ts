import { expect, test } from '@playwright/test';
import { CONTACT_CHANNELS, SEARCH_INDEXING, SITE_BASE } from '../src/site.config.mjs';
import { robotsContent } from '../src/lib/robots.mjs';
import { RECORDS, ROUTES, SAMPLE_ONLY, msg, open, pathOf, routeOf } from './helpers';

/** Picks an option of a topic combobox by its visible label. */
async function choose(form: import('@playwright/test').Locator, label: string) {
  await form.getByRole('combobox').click();
  await form.getByRole('option', { name: label, exact: true }).click();
}

const demo = !CONTACT_CHANNELS.form_endpoint;

test.describe('contact form', () => {
  test('errors are announced in a summary and next to each field', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await open(page, pathOf('page:contact', 'de-DE'));
    const form = page.locator('form[data-form="contact"]');
    await form.locator('button[type="submit"]').click();
    const summary = form.locator('.error-summary');
    await expect(summary).toBeVisible();
    await expect(summary).toBeFocused();
    await expect(summary.locator('li')).not.toHaveCount(0);
    await expect(form.locator('#contact-email')).toHaveAttribute('aria-invalid', 'true');
    await expect(form.locator('#contact-email-error')).not.toBeEmpty();
    await form.locator('#contact-email').fill('kein-mail');
    await form.locator('button[type="submit"]').click();
    await expect(form.locator('#contact-email-error')).toHaveText(msg('de-DE', 'form.errorEmail'));
  });

  test('the address context preselects the intent and names the product', async ({ page }) => {
    await open(page, `${pathOf('page:contact', 'en-GB')}?intent=sales&product_id=idp-pass`);
    const form = page.locator('form[data-form="contact"]');
    await expect(form.locator('input[name="intent"][value="sales"]')).toBeChecked();
    await expect(form.locator('[data-context]')).toBeVisible();
    await expect(form.locator('[data-context]')).toContainText(RECORDS.find((r) => r.id === 'idp-pass')!.t['en-GB'].title.replace('{{PRODUCT_NAME}}', 'idp pass'));
    await expect(form.locator('input[name="product_id"]')).toHaveValue('idp-pass');
    // Fields of other intents stay hidden; switching the intent shows its own field.
    await expect(form.locator('[data-intent="sales"]')).toBeVisible();
    await expect(form.locator('[data-intent="media"]')).toBeHidden();
    await expect(form.getByRole('combobox')).toContainText(msg('en-GB', 'contact.intent.sales'));
    await choose(form, msg('en-GB', 'contact.intent.media'));
    await expect(form.locator('input[name="intent"][value="media"]')).toBeChecked();
    await expect(form.locator('[data-intent="media"]')).toBeVisible();
    await expect(form.locator('[data-intent="sales"]')).toBeHidden();
  });

  test('in demo mode a valid message opens the thank-you page and sends nothing', async ({ page }) => {
    test.skip(!demo, 'Only while the form endpoint is empty.');
    await open(page, pathOf('page:contact', 'tr-TR'));
    const form = page.locator('form[data-form="contact"]');
    const sent: string[] = [];
    page.on('request', (r) => {
      if (r.method() !== 'GET' || /Ay(ş|%C5%9F)e|ornek(@|%40)example/i.test(r.url() + (r.postData() ?? ''))) sent.push(`${r.method()} ${r.url()}`);
    });
    await choose(form, msg('tr-TR', 'contact.intent.general'));
    await form.locator('#contact-name').fill('Ayşe Örnek');
    await form.locator('#contact-email').fill('ornek@example.com');
    await form.locator('#contact-message').fill('Bir sorum var.');
    await form.locator('#contact-consent').check();
    await form.locator('button[type="submit"]').click();
    await page.waitForURL(new RegExp(`${SITE_BASE}/${pathOf('page:thank_you', 'tr-TR')}$`));
    expect(sent).toEqual([]);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', robotsContent({ indexable: false, searchIndexing: SEARCH_INDEXING })!);
  });

  test('in demo mode personal fields carry no name, so nothing reaches an address', async ({ page }) => {
    test.skip(!demo, 'Only while the form endpoint is empty.');
    // Sample pages (speak up, job adverts) are not built (26 Dec 2026); a published job advert joins.
    const job = ROUTES.find((r) => r.type === 'job' && r.locale === 'de-DE');
    const keys = ['page:contact', 'page:support', 'page:speak_up', ...(job ? [job.key] : [])].filter((k) => routeOf(k, 'de-DE'));
    for (const path of keys.map((k) => pathOf(k, 'de-DE'))) {
      await open(page, path);
      const form = page.locator('form[data-form]');
      await expect(form).toHaveAttribute('data-demo', 'true');
      await expect(form).toHaveAttribute('method', 'get');
      await expect(form).toHaveAttribute('action', `${SITE_BASE}/${pathOf('page:thank_you', 'de-DE')}`);
      await expect(form.locator('input[type="text"][name], input[type="email"][name], input[type="tel"][name], input[type="url"][name], textarea[name]')).toHaveCount(0);
    }
  });
});

test.describe('other forms', () => {
  for (const [key, kind] of [
    ['page:support', 'support'],
    ['page:speak_up', 'speak_up'],
    [ROUTES.find((r) => r.type === 'job' && r.locale === 'en-GB')?.key ?? 'job:none', 'apply'],
  ] as const) {
    test(`${kind} form validates and, in demo mode, ends on the thank-you page`, async ({ page }) => {
      test.skip(!routeOf(key, 'en-GB'), SAMPLE_ONLY);
      await open(page, pathOf(key, 'en-GB'));
      const form = page.locator(`form[data-form="${kind}"]`);
      await form.locator('button[type="submit"]').click();
      await expect(form.locator('.error-summary')).toBeVisible();
      if (kind === 'speak_up') {
        await choose(form, msg('en-GB', 'form.categoryCorruption'));
        await form.locator('#speak_up-description').fill('Example report.');
      } else {
        await form.locator(`#${kind}-name`).fill('Sam Example');
        await form.locator(`#${kind}-email`).fill('sam@example.org');
        if (kind === 'support') await form.locator('#support-subject').fill('Question');
        await form.locator(`#${kind}-message`).fill('Hello.');
      }
      await form.locator(`#${kind}-consent`).check();
      await form.locator('button[type="submit"]').click();
      if (demo) await page.waitForURL(new RegExp(`${SITE_BASE}/${pathOf('page:thank_you', 'en-GB')}$`));
    });
  }
});
