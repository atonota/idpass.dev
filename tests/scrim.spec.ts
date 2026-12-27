import { expect, test, type Page } from '@playwright/test';
import { NO_CONSENT } from '../playwright.config';
import { open, pathOf } from './helpers';
import { FORM_ON, FORM_ONLY } from './form-state';

// HAREKET.md section 8: one shared scrim (2 px blur, black at 0.2) behind every open overlay. It fades
// with the motion contract, a click on it closes the overlay, Escape returns focus, the opener stays
// sharp above it, and it never adds a scrollbar.

const scrim = (page: Page) => page.locator('[data-scrim]');
const scrimStyle = (page: Page) =>
  scrim(page).evaluate((el) => {
    const s = getComputedStyle(el);
    return { on: el.classList.contains('is-on'), filter: s.backdropFilter || (s as any).webkitBackdropFilter, bg: s.backgroundColor, z: Number(s.zIndex), duration: s.transitionDuration, easing: s.transitionTimingFunction };
  });
const zOf = (page: Page, selector: string) => page.locator(selector).first().evaluate((el) => Number(getComputedStyle(el).zIndex));

test('a header dropdown shows the scrim under the header; a click on the scrim closes it', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, pathOf('page:products', 'de-DE'));
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  expect((await scrimStyle(page)).on).toBe(false);
  const trigger = page.locator('.site-nav .nav-trigger').first();
  await trigger.click();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(scrim(page)).toHaveClass(/is-on/);
  const s = await scrimStyle(page);
  expect(s.filter).toContain('blur(2px)');
  expect(s.bg).toBe('rgba(0, 0, 0, 0.2)');
  expect(s.easing).toContain('cubic-bezier(0.65, 0, 0.35, 1)');
  expect(await zOf(page, '.site-header'), 'the header stays sharp above the scrim').toBeGreaterThan(s.z);
  expect(await page.evaluate(() => document.documentElement.scrollWidth), 'no scrollbar or shift').toBe(width);
  await page.mouse.click(683, 700);
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  await expect(scrim(page)).not.toHaveClass(/is-on/);
});

test('Escape closes a header dropdown, hides the scrim and returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, pathOf('page:products', 'en-GB'));
  const trigger = page.locator('.site-nav .nav-trigger').first();
  await trigger.click();
  await expect(scrim(page)).toHaveClass(/is-on/);
  await page.keyboard.press('Escape');
  await expect(trigger).toBeFocused();
  await expect(scrim(page)).not.toHaveClass(/is-on/);
});

test('the mobile menu shows the scrim and a tap on it closes the menu', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await open(page, pathOf('page:home', 'tr-TR'));
  const toggle = page.locator('.menu-toggle');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(scrim(page)).toHaveClass(/is-on/);
  const box = (await page.locator('.site-header').boundingBox())!;
  await page.mouse.click(195, Math.min(830, box.y + box.height + 20));
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(scrim(page)).not.toHaveClass(/is-on/);
});

test('the topic dropdown of the contact form shows the scrim and stays above it', { tag: '@form' }, async ({ page }) => {
  test.skip(!FORM_ON, FORM_ONLY);
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, pathOf('page:contact', 'de-DE'));
  const combo = page.locator('[role="combobox"]').first();
  await combo.scrollIntoViewIfNeeded();
  await combo.click();
  await expect(combo).toHaveAttribute('aria-expanded', 'true');
  await expect(scrim(page)).toHaveClass(/is-on/);
  const s = await scrimStyle(page);
  const raised = await combo.evaluate((el) => Number(getComputedStyle(el.closest('.combo')!).zIndex));
  expect(raised).toBeGreaterThan(s.z);
  await page.keyboard.press('Escape');
  await expect(combo).toHaveAttribute('aria-expanded', 'false');
  await expect(scrim(page)).not.toHaveClass(/is-on/);
});

test('with reduced motion the scrim appears without a fade', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, pathOf('page:products', 'de-DE'));
  await page.locator('.site-nav .nav-trigger').first().click();
  await expect(scrim(page)).toHaveClass(/is-on/);
  const durations = (await scrimStyle(page)).duration.split(',').map((d) => parseFloat(d) * (d.trim().endsWith('ms') ? 1 : 1000));
  for (const d of durations) expect(d).toBeLessThanOrEqual(1);
});

test.describe('consent settings', () => {
  test.use({ storageState: NO_CONSENT });
  test('opening the settings in the banner shows the scrim', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, pathOf('page:home', 'en-GB'));
    const toggle = page.locator('[data-consent-toggle]');
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await expect(scrim(page)).toHaveClass(/is-on/);
    expect(await zOf(page, '[data-consent-banner]')).toBeGreaterThan((await scrimStyle(page)).z);
  });
});

test.describe('consent banner closing with its settings open', () => {
  test.use({ storageState: NO_CONSENT });
  test('the scrim leaves with the banner, so the page is usable again', async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 900 });
    await open(page, pathOf('page:products', 'de-DE'));
    await page.locator('[data-consent-toggle]').click();
    await expect(scrim(page)).toHaveClass(/is-on/);
    await page.locator('[data-consent-banner] [data-consent-action="save"]').click();
    await expect(page.locator('[data-consent-banner]')).toBeHidden();
    await expect(scrim(page)).not.toHaveClass(/is-on/);
  });
});
