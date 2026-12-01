import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { open, pathOf } from './helpers';

// Batch 2: one branded check box and radio from control tokens, and a token audit of the round 4
// building blocks (radius, spacing and sizes come from tokens.css only).

test('the round 4 stylesheet takes radius, spacing and sizes from tokens only', () => {
  const css = readFileSync(new URL('../src/styles/components.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  const bad: string[] = [];
  const PROPS = /^\s*(border-radius|border-[a-z-]*-radius|padding[a-z-]*|margin[a-z-]*|gap|row-gap|column-gap|inline-size|block-size|min-inline-size|min-block-size|max-inline-size|max-block-size|font-size)\s*:\s*([^;]+);/;
  const OK = /^(0|auto|100%|inherit|none|(var\(--[a-z0-9-]+\)|calc\([^;]*var\(--[a-z0-9-]+\)[^;]*\)|0)(\s+(var\(--[a-z0-9-]+\)|0|auto))*)$/;
  css.split('\n').forEach((line, i) => {
    const m = PROPS.exec(line);
    if (m && !OK.test(m[2].trim())) bad.push(`${i + 1}: ${line.trim()}`);
  });
  expect(bad).toEqual([]);
});

test.describe('branded check box', () => {
  for (const scheme of ['light', 'dark'] as const) {
    test(`size, radius, gap, first-line alignment, clear space and states (${scheme})`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.setViewportSize({ width: 320, height: 800 });
      await open(page, pathOf('page:contact', 'de-DE'));
      const box = page.locator('#contact-consent');
      const row = box.locator('xpath=ancestor::label[1]');
      const text = row.locator('.choice-text');
      const tokens = await page.evaluate(() => {
        const probe = document.createElement('div');
        probe.style.cssText = 'position:absolute;inline-size:var(--control-box);border-radius:var(--r-control);margin-block-start:var(--sp-3);';
        document.body.append(probe);
        const s = getComputedStyle(probe);
        const out = { box: parseFloat(s.width), radius: s.borderTopLeftRadius, gap: parseFloat(s.marginTop) };
        probe.remove();
        return out;
      });
      const style = await box.evaluate((el) => {
        const s = getComputedStyle(el);
        return { appearance: s.appearance, w: el.getBoundingClientRect().width, radius: s.borderTopLeftRadius, bg: s.backgroundColor, border: s.borderTopColor };
      });
      expect(style.appearance).toBe('none');
      expect(Math.round(style.w)).toBe(Math.round(tokens.box));
      expect(style.radius).toBe(tokens.radius);
      // A clear gap between box and label; the box centred on the first line of the label.
      const b = (await box.boundingBox())!;
      const tb = (await text.boundingBox())!;
      expect(tb.x - (b.x + b.width)).toBeGreaterThanOrEqual(tokens.gap - 0.5);
      const lineHeight = await text.evaluate((el) => parseFloat(getComputedStyle(el).lineHeight));
      expect(Math.abs(b.y + b.height / 2 - (tb.y + lineHeight / 2))).toBeLessThanOrEqual(1.5);
      // The whole row is the hit area, and the link below keeps clear space from it.
      expect((await row.boundingBox())!.height).toBeGreaterThanOrEqual(44);
      const link = row.locator('xpath=following-sibling::p[1]//a');
      const lb = (await link.boundingBox())!;
      const rb = (await row.boundingBox())!;
      expect(lb.y - (rb.y + rb.height)).toBeGreaterThanOrEqual(12 - 0.5);
      // Checked: filled with the accent and a drawn mark; clicking the label toggles it.
      await text.click();
      await expect(box).toBeChecked();
      // The fill fades in with the motion tokens, so the check waits for it.
      await expect.poll(() => box.evaluate((el) => getComputedStyle(el).backgroundColor)).not.toBe(style.bg);
      expect(await box.evaluate((el) => getComputedStyle(el, '::before').transform)).not.toBe('none');
      await text.click();
      await expect(box).not.toBeChecked();
      // Invalid: the submit check marks it.
      await page.locator('form[data-form="contact"] button[type="submit"]').click();
      await expect(box).toHaveAttribute('aria-invalid', 'true');
      const invalidBorder = await box.evaluate((el) => getComputedStyle(el).borderTopColor);
      expect(invalidBorder).not.toBe(style.border);
    });
  }

  test('keyboard focus underlines the label and draws no ring', async ({ page, browserName }) => {
    await open(page, pathOf('page:contact', 'en-GB'));
    await page.locator('#contact-message').focus();
    await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
    await expect(page.locator('#contact-consent')).toBeFocused();
    const s = await page.locator('#contact-consent').evaluate((el) => {
      const own = getComputedStyle(el);
      const label = getComputedStyle(el.closest('.choice')!.querySelector('.choice-text')!);
      return { outline: own.outlineStyle, decoration: label.textDecorationLine };
    });
    expect(s.outline).toBe('none');
    expect(s.decoration).toContain('underline');
  });

  test('the disabled box in the consent settings looks disabled and stays checked', async ({ browser }) => {
    const context = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const page = await context.newPage();
    await open(page, pathOf('page:home', 'de-DE'));
    await page.locator('[data-consent-toggle]').click();
    const disabled = page.locator('[data-consent-banner] input[disabled]');
    await expect(disabled).toBeChecked();
    expect(await disabled.evaluate((el) => getComputedStyle(el).cursor)).toBe('default');
    await context.close();
  });

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });
    test('the styled native box still checks', async ({ page }) => {
      await open(page, pathOf('page:contact', 'de-DE'));
      await page.locator('#contact-consent').check();
      await expect(page.locator('#contact-consent')).toBeChecked();
    });
  });
});

test.describe('open roles', () => {
  test('level column, level filter without script, and old addresses lead to the new ones', async ({ page }) => {
    await open(page, pathOf('page:careers', 'en-GB'));
    const rows = page.locator('.roles tbody tr');
    const total = await rows.count();
    expect(total).toBeGreaterThanOrEqual(5);
    const levels = await rows.evaluateAll((trs) => trs.map((tr) => tr.getAttribute('data-level')));
    for (const l of ['junior', 'mid', 'senior']) expect(levels).toContain(l);
    await page.locator('.level-filter label', { hasText: 'Senior' }).click();
    for (const tr of await rows.all()) {
      if ((await tr.getAttribute('data-level')) === 'senior') await expect(tr).toBeVisible();
      else await expect(tr).toBeHidden();
    }
    await page.locator('.level-filter label').first().click();
    await expect(rows.filter({ visible: true })).toHaveCount(total);
    for (const title of await page.locator('.roles tbody th a').allInnerTexts()) expect(title).not.toMatch(/Frappe|Keycloak|ERPNext/);
    const res = await page.goto('en-gb/company/careers/senior-backend-engineer-frappe-python');
    expect(res?.status()).toBe(200);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /senior-python-backend-developer$/);
    await page.waitForURL(/senior-python-backend-developer$/);
  });
});
