import { expect, test, type Page, type TestInfo } from '@playwright/test';
import { ROUTES, open } from './helpers';
import { FORM_ON, FORM_ONLY } from './form-state';

// Only long words may be hyphenated. A word of 10 letters or fewer, with or without punctuation
// around it, must stay on one line on the German pages at 320 px. Chromium enforces it; WebKit
// supports fewer hyphenation limits, so its count is reported as an annotation.
const GERMAN = ROUTES.filter((r) => r.locale === 'de-DE');

async function checkWords(page: Page, browserName: string, info: TestInfo, routes: typeof ROUTES, words: string[]) {
  await page.setViewportSize({ width: 320, height: 568 });
  const problems: string[] = [];
  const checked = new Set<string>();
  for (const route of routes) {
    await open(page, route.path);
    const split = await page.evaluate(() => {
      const out: string[] = [];
      const seen: string[] = [];
      const walker = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const parent = node.parentElement;
        if (!parent || parent.closest('code, pre, svg, script, style, .sr-only, [hidden]')) continue;
        const text = node.textContent ?? '';
        // Tokens are split at white space. Punctuation around a word, such as "(optional)" or
        // "Datenbank.", stays part of the check. Tokens with address characters inside (e-mail,
        // domain, path) or a hard hyphen may break there as the allowed last resort, so they are skipped.
        for (const m of text.matchAll(/\S+/gu)) {
          const core = m[0].replace(/^[^\p{L}\p{M}]+|[^\p{L}\p{M}]+$/gu, '');
          if (core.length < 2 || core.length > 10 || /[^\p{L}\p{M}]/u.test(core)) continue;
          const start = m.index! + m[0].indexOf(core);
          const range = document.createRange();
          range.setStart(node, start);
          range.setEnd(node, start + core.length);
          const tops = new Set(Array.from(range.getClientRects()).filter((r) => r.width > 0).map((r) => Math.round(r.top)));
          if (tops.size > 1) out.push(m[0]);
          seen.push(core);
        }
      }
      return { out, seen };
    });
    for (const word of split.out) problems.push(`${route.path}: ${word}`);
    for (const word of split.seen) checked.add(word);
  }
  const line = `${browserName}: ${problems.length} short words split${problems.length ? ` (${problems.slice(0, 10).join(', ')})` : ''}`;
  console.log(line);
  info.annotations.push({ type: 'short words split', description: line });
  // Words the QA found split with punctuation around them ("(optio-nal)", "anmel-den“,", "Post-fach.“").
  for (const word of words) expect(checked.has(word), `"${word}" is on a German page and checked`).toBe(true);
  if (browserName === 'chromium') expect(problems).toEqual([]);
}

test('short German words are never split across lines at 320 px', async ({ page, browserName }, info) => {
  await checkWords(page, browserName, info, GERMAN, ['anmelden', 'Postfach']);
});

test('short German words in the forms are never split across lines at 320 px', { tag: '@form' }, async ({ page, browserName }, info) => {
  test.skip(!FORM_ON, FORM_ONLY);
  await checkWords(page, browserName, info, GERMAN.filter((r) => ['page:contact', 'page:support'].includes(r.key)), ['optional']);
});
