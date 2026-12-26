import { expect, test } from '@playwright/test';
import { INDEXABLE, SAMPLE_PATHS, open } from './helpers';

// Crawlers of answer engines often read a page without running its scripts. With JavaScript switched
// off, every published page must show its heading, its main text, its tables and its FAQ answers.
// Chromium opens every page; WebKit opens the sample of every template.
test.use({ javaScriptEnabled: false });

const pathsFor = (browser: string) => (browser === 'chromium' ? INDEXABLE.map((r) => r.path) : SAMPLE_PATHS);

test('every page shows its full main content without JavaScript', async ({ page }, info) => {
  test.setTimeout(600_000);
  const problems: string[] = [];
  for (const path of pathsFor(info.project.name)) {
    await open(page, path);
    const report = await page.evaluate(() => {
      const out: string[] = [];
      const main = document.querySelector('main');
      if (!main) return ['no main'];
      const visible = (el: Element) => {
        const box = (el as HTMLElement).getBoundingClientRect();
        const style = getComputedStyle(el);
        return box.width > 0 && box.height > 0 && style.visibility !== 'hidden' && style.display !== 'none';
      };
      const h1 = main.querySelectorAll('h1');
      if (h1.length !== 1 || !visible(h1[0])) out.push(`h1: ${h1.length}, visible: ${h1[0] ? visible(h1[0]) : false}`);
      const text = (main as HTMLElement).innerText.replace(/\s+/g, ' ').trim();
      if (text.split(' ').length < 40) out.push(`only ${text.split(' ').length} visible words`);
      for (const table of main.querySelectorAll('table')) {
        if (!visible(table)) out.push(`hidden table: ${table.querySelector('th')?.textContent?.trim()}`);
        if (!table.querySelector('td')) out.push('table without cells');
      }
      // FAQ answers sit in <details>: closed, but in the document and opened by a click without script.
      for (const d of main.querySelectorAll('details')) {
        const answer = (d.textContent ?? '').replace(d.querySelector('summary')?.textContent ?? '', '').trim();
        if (!answer) out.push(`empty answer: ${d.querySelector('summary')?.textContent?.trim()}`);
        if (!visible(d.querySelector('summary')!)) out.push(`hidden question: ${d.querySelector('summary')?.textContent?.trim()}`);
      }
      // Every answer of the page's FAQ data is in the main content.
      const all = (main.textContent ?? '').replace(/\s+/g, ' ');
      for (const s of document.querySelectorAll('script[type="application/ld+json"]')) {
        const nodes = JSON.parse(s.textContent ?? '{}')['@graph'] ?? [];
        for (const n of nodes) for (const q of n.mainEntity ?? []) {
          const answer = String(q.acceptedAnswer?.text ?? '').replace(/\s+/g, ' ').trim();
          if (answer && !all.includes(answer)) out.push(`FAQ answer missing: ${String(q.name).slice(0, 50)}`);
        }
      }
      return out;
    });
    for (const p of report) problems.push(`${path}: ${p}`);
  }
  expect(problems).toEqual([]);
});

test('a FAQ answer opens with a click when JavaScript is off', async ({ page }) => {
  const path = INDEXABLE.find((r) => r.key === 'product:idp-pass' && r.locale === 'en-GB')!.path;
  await open(page, path);
  const first = page.locator('main details').first();
  await first.locator('summary').click();
  await expect(first).toHaveAttribute('open', '');
  await expect(first.locator(':scope > :not(summary)').first()).toBeVisible();
});
