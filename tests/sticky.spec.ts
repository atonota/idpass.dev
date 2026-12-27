import { expect, test, type Page } from '@playwright/test';
import { open, pathOf } from './helpers';

// HAREKET.md 3 and 5: the header sticks and compacts while the page scrolls, never hides focused
// content, and steps aside when it would cover too much of the view. Product pages keep their summary
// in view beside the long feature lists on wide screens.

const PRODUCT = () => pathOf('product:idp-pass', 'en-GB');
const headerBox = (page: Page) => page.locator('header.site-header').evaluate((el) => {
  const r = el.getBoundingClientRect();
  return { top: r.top, bottom: r.bottom, height: r.height, position: getComputedStyle(el).position, stuck: el.classList.contains('is-stuck'), shadow: getComputedStyle(el).boxShadow };
});

test('the header stays in view and compacts while the page scrolls, without moving the page', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, PRODUCT());
  const before = await headerBox(page);
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  expect(before.position).toBe('sticky');
  expect(before.stuck).toBe(false);
  await page.evaluate(() => window.scrollTo(0, 1500));
  await expect.poll(async () => (await headerBox(page)).stuck).toBe(true);
  const after = await headerBox(page);
  // The top edge tucks away a little: the bar is more compact, the rest stays in view.
  expect(after.top).toBeLessThan(0);
  expect(after.top).toBeGreaterThan(-20);
  expect(after.height).toBe(before.height);
  expect(after.shadow).not.toBe('none');
  expect(await page.evaluate(() => document.documentElement.scrollHeight), 'no layout shift').toBe(height);
});

test('a focused link is never hidden under the header', async ({ page, browserName }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, PRODUCT());
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  const link = page.locator('main a[href]').nth(2);
  await link.focus();
  const header = await headerBox(page);
  const box = (await link.boundingBox())!;
  expect(box.y, browserName).toBeGreaterThanOrEqual(header.bottom - 1);
});

for (const size of [
  { name: 'phone', width: 390, height: 844, root: '100%' },
  { name: 'phone with 200 % text', width: 320, height: 568, root: '200%' },
  { name: 'phone held sideways', width: 844, height: 390, root: '100%' },
  { name: 'phone held sideways with 200 % text', width: 844, height: 390, root: '200%' },
]) {
  test(`${size.name}: a sticking header never takes more than 30 % of the view`, async ({ page }) => {
    await page.setViewportSize(size);
    await open(page, PRODUCT());
    await page.addStyleTag({ content: `html { font-size: ${size.root} !important; }` });
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    const h = await headerBox(page);
    const tall = await page.evaluate(() => document.documentElement.classList.contains('header-tall'));
    if (h.position === 'sticky') expect(h.height).toBeLessThanOrEqual(size.height * 0.3 + 1);
    else expect(tall).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(size.width);
  });
}

test('the open phone menu scrolls inside the sticky header, so every link is in reach', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, PRODUCT());
  await page.evaluate(() => window.scrollTo(0, 1200));
  // A real press at the button's place: Playwright's own click would scroll the page first.
  const button = (await page.locator('.menu-toggle').boundingBox())!;
  expect(button.y).toBeGreaterThanOrEqual(0);
  await page.mouse.click(button.x + button.width / 2, button.y + button.height / 2);
  await expect(page.locator('.menu-toggle')).toHaveAttribute('aria-expanded', 'true');
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  const opened = await headerBox(page);
  expect(opened.position).toBe('sticky');
  expect(opened.top).toBeGreaterThanOrEqual(-20);
  expect(opened.top).toBeLessThanOrEqual(0);
  for (const trigger of await page.locator('.nav-trigger').all()) if (await trigger.isVisible()) await trigger.click();
  const h = await headerBox(page);
  expect(h.top).toBeGreaterThanOrEqual(-20);
  expect(h.top).toBeLessThanOrEqual(0);
  expect(h.bottom).toBeLessThanOrEqual(844 + 1);
  const last = page.locator('#site-menu a').last();
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeInViewport();
});

test('the product summary stays beside the feature lists on wide screens and does not stick on phones', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, PRODUCT());
  const summary = page.locator('.doc-summary');
  await expect(summary.locator('a.btn')).toHaveCount(1);
  expect(await page.locator('.doc-aside').evaluate((el) => getComputedStyle(el).position)).toBe('sticky');
  await page.locator('.doc-main').evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + el.offsetHeight * 0.6));
  await expect(summary).toBeInViewport();
  const header = await headerBox(page);
  expect((await summary.boundingBox())!.y).toBeGreaterThanOrEqual(header.bottom - 1);
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.locator('.doc-aside').evaluate((el) => getComputedStyle(el).position)).toBe('static');
});
