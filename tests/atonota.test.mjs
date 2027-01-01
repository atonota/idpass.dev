import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { EXTERNAL_LINKS, PRODUCT_NAME } from '../src/site.config.mjs';

test('product name', () => assert.equal(PRODUCT_NAME, 'idpass'));
const since = { 'de-DE': 'Dezember 2025', 'en-GB': 'December 2025', 'tr-TR': 'Aralık 2025' };
const cases = [
  ['de-DE', 'Forschung und Entwicklung', 'Technologie-Start-ups', 'de/investmentansatz'],
  ['en-GB', 'research and development', 'technology startups', 'en-gb/investment-approach'],
  ['tr-TR', 'araştırma ve geliştirme', 'teknoloji girişimlerine', 'tr/yatirim-yaklasimi'],
];

for (const [locale, research, startups, path] of cases) {
  test(`company describes AtonotA and links to its investment approach in ${locale}`, () => {
    const copy = readFileSync(`src/content/pages/company/${locale}.md`, 'utf8')
      .replace(/<!-- demo -->[\s\S]*?<!-- \/demo -->/g, '');
    assert.ok(copy.includes(since[locale]));
    assert.ok(copy.includes(research));
    assert.ok(copy.includes(startups));
    const [key] = Object.entries(EXTERNAL_LINKS).find(([, url]) => url === `https://atonota.com/${path}`);
    assert.ok(copy.includes(`(ext:${key})`));
  });
}
