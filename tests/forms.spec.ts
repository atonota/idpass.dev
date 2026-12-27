import { expect, test } from '@playwright/test';
import { CONTACT_CHANNELS, SEARCH_INDEXING } from '../src/site.config.mjs';
import { robotsContent } from '../src/lib/robots.mjs';
import { RECORDS, msg, open, pathOf } from './helpers';
import { FORM_ON, FORM_ONLY, JOB_KEY, MAIL_ONLY, anyPathOf } from './form-state';

// The forms with an endpoint set (npm run test:form). What the pages show without one is checked in
// email-contact.spec.ts.

/** Picks an option of a topic combobox by its visible label. */
async function choose(form: import('@playwright/test').Locator, label: string) {
  await form.getByRole('combobox').click();
  await form.getByRole('option', { name: label, exact: true }).click();
}

/** Answers the form endpoint inside the browser and collects what would have been sent there. */
async function catchPosts(page: import('@playwright/test').Page) {
  const posts: Array<{ method: string; data: Record<string, string> }> = [];
  await page.route(`${CONTACT_CHANNELS.form_endpoint}**`, async (r) => {
    posts.push({ method: r.request().method(), data: Object.fromEntries(new URLSearchParams(r.request().postData() ?? '')) });
    await r.fulfill({ contentType: 'text/html', body: '<h1>received</h1>' });
  });
  return posts;
}

test('the thank-you page stays out of search engines', async ({ page }) => {
  test.skip(FORM_ON, MAIL_ONLY);
  await open(page, pathOf('page:thank_you', 'tr-TR'));
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', robotsContent({ indexable: false, searchIndexing: SEARCH_INDEXING })!);
});

test.describe('contact form', { tag: '@form' }, () => {
  test.skip(!FORM_ON, FORM_ONLY);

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

  test('a valid message goes to the endpoint once, with every field and its context', async ({ page }) => {
    const posts = await catchPosts(page);
    await open(page, `${pathOf('page:contact', 'tr-TR')}?product_id=idp-pass`);
    const form = page.locator('form[data-form="contact"]');
    await choose(form, msg('tr-TR', 'contact.intent.general'));
    await form.locator('#contact-name').fill('Ayşe Örnek');
    await form.locator('#contact-email').fill('ornek@example.com');
    await form.locator('#contact-message').fill('Bir sorum var.');
    // Without the privacy tick nothing is sent.
    await form.locator('button[type="submit"]').click();
    await expect(form.locator('.error-summary')).toBeVisible();
    expect(posts).toEqual([]);
    await form.locator('#contact-consent').check();
    await form.locator('button[type="submit"]').click();
    await expect(page.locator('h1')).toHaveText('received');
    expect(posts).toHaveLength(1);
    expect(posts[0].method).toBe('POST');
    expect(posts[0].data).toMatchObject({ intent: 'general', product_id: 'idp-pass', name: 'Ayşe Örnek', email: 'ornek@example.com', message: 'Bir sorum var.' });
  });

  test('every form posts to the endpoint, and its personal fields carry a name', async ({ page }) => {
    for (const key of ['page:contact', 'page:support', 'page:speak_up', JOB_KEY]) {
      await open(page, anyPathOf(key, 'de-DE'));
      const form = page.locator('form[data-form]');
      await expect(form).toHaveCount(1);
      await expect(form).toHaveAttribute('method', 'post');
      await expect(form).toHaveAttribute('action', CONTACT_CHANNELS.form_endpoint);
      await expect(form.locator('input[data-label]:not([name]), textarea:not([name])')).toHaveCount(0);
      await expect(page.locator('[data-mail-panel], [data-mail-topic]')).toHaveCount(0);
    }
  });
});

test.describe('other forms', { tag: '@form' }, () => {
  test.skip(!FORM_ON, FORM_ONLY);

  for (const [key, kind] of [
    ['page:support', 'support'],
    ['page:speak_up', 'speak_up'],
    [JOB_KEY, 'apply'],
  ] as const) {
    test(`${kind} form validates and posts to the endpoint`, async ({ page }) => {
      const posts = await catchPosts(page);
      await open(page, anyPathOf(key, 'en-GB'));
      const form = page.locator(`form[data-form="${kind}"]`);
      await form.locator('button[type="submit"]').click();
      await expect(form.locator('.error-summary')).toBeVisible();
      expect(posts).toEqual([]);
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
      await expect(page.locator('h1')).toHaveText('received');
      expect(posts).toHaveLength(1);
      expect(posts[0].data).toMatchObject(kind === 'speak_up' ? { category: 'corruption', description: 'Example report.' } : { name: 'Sam Example', email: 'sam@example.org', message: 'Hello.' });
    });
  }
});
