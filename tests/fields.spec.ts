import { expect, test } from '@playwright/test';
import { open, pathOf } from './helpers';
import { FORM_ON, FORM_ONLY } from './form-state';

// Form fields have their own surface (TUR4 section 9): different from page and card in both themes,
// with a border of at least 3:1 against field, card and page.
const lum = (rgb: string) => {
  const [r, g, b] = rgb.match(/\d+(\.\d+)?/g)!.slice(0, 3).map((v) => Number(v) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

for (const scheme of ['light', 'dark'] as const) {
  test(`fields stand on their own surface with a 3:1 border (${scheme})`, { tag: '@form' }, async ({ page }) => {
    test.skip(!FORM_ON, FORM_ONLY);
    await page.emulateMedia({ colorScheme: scheme });
    await open(page, pathOf('page:support', 'en-GB'));
    const colours = await page.evaluate(() => {
      const bg = (el: Element) => getComputedStyle(el).backgroundColor;
      const field = document.querySelector('#support-subject')!;
      return {
        page: bg(document.body),
        card: bg(document.querySelector('form.form')!),
        field: bg(field),
        line: getComputedStyle(field).borderTopColor,
        textarea: bg(document.querySelector('#support-message')!),
        row: bg(document.querySelector('.form .choice')!),
      };
    });
    expect(colours.field).not.toBe(colours.page);
    expect(colours.field).not.toBe(colours.card);
    expect(colours.textarea).toBe(colours.field);
    expect(colours.row).toBe(colours.field);
    if (scheme === 'light') expect(lum(colours.field)).toBeLessThan(Math.min(lum(colours.page), lum(colours.card)));
    else expect(lum(colours.field)).toBeGreaterThan(lum(colours.card));
    for (const n of [colours.field, colours.card, colours.page]) expect(ratio(colours.line, n)).toBeGreaterThanOrEqual(3);
    // Focus and filled states each change the surface.
    const subject = page.locator('#support-subject');
    const surface = () => subject.evaluate((el) => getComputedStyle(el).backgroundColor);
    await subject.focus();
    await expect.poll(surface).not.toBe(colours.field);
    await subject.fill('Question');
    await page.locator('#support-name').focus();
    await expect.poll(surface).not.toBe(colours.field);
  });
}

test('the topic dropdown button uses the field surface', { tag: '@form' }, async ({ page }) => {
  test.skip(!FORM_ON, FORM_ONLY);
  await open(page, pathOf('page:contact', 'de-DE'));
  const [combo, field] = await page.evaluate(() => [
    getComputedStyle(document.querySelector('[role="combobox"]')!).backgroundColor,
    getComputedStyle(document.querySelector('#contact-name')!).backgroundColor,
  ]);
  expect(combo).toBe(field);
});
