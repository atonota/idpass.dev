import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { SAMPLE_ONLY, isPublished, msg, open, pathOf } from './helpers';

// Owner's decision, 25 December 2026: on a narrow screen no table scrolls sideways.
// People who tested the site on phones read the cut-off comparison table as a broken page.
// Each row of a table that does not fit becomes a list item. Tapping it opens a sheet from the
// bottom that covers 80% of the screen and shows every column of the row.

test('a wide table on a phone becomes a list, and an item opens an 80% bottom sheet', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  // The comparison fact sheet has the widest real table (four columns).
  await open(page, pathOf('resource:facts-comparison', 'tr-TR'));
  const box = page.locator('main .table-wrap').first();
  const rows = await box.locator('tbody tr').count();
  const list = page.locator('.table-list').first();
  await list.scrollIntoViewIfNeeded();
  await expect(list).toBeVisible();
  await expect(box).toHaveClass(/is-listed/);
  await expect(box).toHaveAttribute('aria-hidden', 'true');
  const items = list.locator('.table-list__item');
  await expect(items).toHaveCount(rows);

  const firstLabel = (await box.locator('tbody tr').first().locator('th, td').first().textContent())!.trim();
  await expect(items.first()).toHaveText(firstLabel);
  await items.first().click();
  const sheet = page.locator('dialog.table-sheet');
  await expect(sheet).toBeVisible();
  await expect(sheet.locator('.table-sheet__title')).toHaveText(firstLabel);
  const headers = await box.locator('thead th').allTextContents();
  await expect(sheet.locator('dt')).toHaveText(headers.slice(1).map((h) => h.trim()));
  await expect(sheet).toHaveClass(/is-open/);
  const height = await sheet.evaluate((el) => el.getBoundingClientRect().height);
  expect(height / 844).toBeCloseTo(0.8, 1);

  await page.keyboard.press('Escape');
  await expect(sheet).toBeHidden();
  await expect(items.first()).toBeFocused();

  await items.nth(1).click();
  await expect(sheet).toBeVisible();
  await sheet.locator('[data-sheet-close]').click();
  await expect(sheet).toBeHidden();
  await expect(sheet.locator('[data-sheet-close]')).toHaveText(msg('tr-TR', 'body.tableClose'));
});

test('no table box scrolls sideways on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  // Turkish pages with wide tables: products, trust centre, support, cookies and the fact sheets.
  const keys = ['page:products', 'page:trust', 'page:careers', 'page:support', 'page:cookies', 'resource:facts-comparison', 'resource:facts-specifications', 'resource:facts-security'];
  for (const key of keys.filter((k) => isPublished(k, 'tr-TR')).map((k) => pathOf(k, 'tr-TR'))) {
    await open(page, key);
    const wide = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>('.table-wrap'))
        .filter((b) => !b.classList.contains('is-listed') && b.scrollWidth > b.clientWidth + 1)
        .map((b) => b.getAttribute('aria-label')),
    );
    expect(wide, `${key}: tables that would scroll sideways`).toEqual([]);
    const sw = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(sw, `${key}: the page itself does not scroll sideways`).toBeLessThanOrEqual(0);
  }
});

test('the careers filter also filters the list', async ({ page }) => {
  test.skip(!isPublished('page:careers', 'tr-TR'), SAMPLE_ONLY);
  await page.setViewportSize({ width: 375, height: 812 });
  await open(page, 'tr/sirket/kariyer');
  const list = page.locator('.roles-block .table-list');
  await expect(list).toBeVisible();
  const all = await list.locator('li:visible').count();
  const first = page.locator('[data-level-filter]').nth(1);
  const level = await first.getAttribute('data-level-filter');
  await first.check({ force: true });
  const shown = await list.locator('li:visible').count();
  const expected = await page.locator(`.roles-block tbody tr[data-level='${level}']`).count();
  expect(shown).toBe(expected);
  expect(shown).toBeLessThanOrEqual(all);
});

test('on a wide screen the table stays a table', async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await open(page, pathOf('resource:facts-comparison', 'en-GB'));
  const box = page.locator('main .table-wrap').first();
  await box.scrollIntoViewIfNeeded();
  await expect(box).toBeVisible();
  await expect(box).not.toHaveClass(/is-listed/);
  await expect(page.locator('.table-list:visible')).toHaveCount(0);
});

test('the sheet uses the motion tokens and no focus ring', async () => {
  const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');
  const sheet = css.slice(css.indexOf('.table-sheet {'));
  expect(sheet).toMatch(/transition: transform var\(--dur\) var\(--ease\);/);
  expect(sheet).toMatch(/block-size: 80dvh;/);
  const part = css.slice(css.indexOf('/* ---------- Tables on narrow screens'));
  expect(part.slice(0, part.indexOf('@media (forced-colors: active)'))).not.toMatch(/outline: [^n]/);
});
