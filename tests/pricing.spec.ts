import { expect, test } from '@playwright/test';
import { open, pathOf } from './helpers';

for (const locale of ['tr-TR', 'en-GB', 'de-DE']) {
  test(`monthly estimate in ${locale} respects free usage, optional fees and invalid inputs`, async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 750 });
    await open(page, pathOf('product:idp-pass', locale));
    const total = page.locator('#cloud-total');
    const users = page.locator('#cloud-users');
    const links = page.locator('#cloud-links');
    const brand = page.locator('#cloud-brand');
    const usd = new Intl.NumberFormat(locale, { style: 'currency', currency: 'USD', currencyDisplay: 'code' });
    const hint = await page.locator('#cloud-hint').innerText();
    await expect(users).toHaveAccessibleDescription('');
    await expect(links).toHaveAccessibleDescription(hint);
    await expect(total).toHaveText(usd.format(0));
    for (const [count, amount] of [[0, 0], [10002, 0], [10003, 0.01], [10500, 1], [25000, 30]]) {
      await users.fill(String(count));
      await expect(total).toHaveText(usd.format(amount));
    }
    await links.fill('2');
    await brand.check();
    await expect(total).toHaveText(usd.format(147));
    await expect(page.locator('[data-cloud] a')).toHaveAttribute('href', /intent=sales&product_id=idp-pass$/);
    for (const invalid of ['', '-1', '1.5', '3e5', '100000000000000000000']) {
      await links.fill(invalid);
      await expect(links).toHaveAttribute('aria-invalid', 'true');
      await expect(links).toHaveAccessibleDescription((await page.locator('#cloud-links-error').innerText()) + ' ' + hint);
      await expect(total).not.toContainText('147');
    }
    await links.fill('0');
    await expect(links).toHaveAccessibleDescription(hint);
    await brand.uncheck();
    await expect(total).toHaveText(usd.format(30));
    await expect(page.locator('body')).not.toContainText('290');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
}

test('the Turkish price list remains usable without JavaScript', async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto(pathOf('product:idp-pass', 'tr-TR'));
  await expect(page.locator('[data-cloud]')).toContainText('10.000');
  await expect(page.locator('#cloud-users')).toBeHidden();
  await expect(page.locator('[data-cloud]').getByText(/SMS/)).toBeVisible();
  await expect(page.locator('[data-cloud] a')).toBeVisible();
  await page.close();
});
