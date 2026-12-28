import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const cases = [
  ['de-DE', 'Forschung und Entwicklung', 'Technologie-Start-ups', 'de/investmentansatz'],
  ['en-GB', 'research and development', 'technology startups', 'en-gb/investment-approach'],
  ['tr-TR', 'araştırma ve geliştirme', 'teknoloji girişimlerine', 'tr/yatirim-yaklasimi'],
];

for (const [locale, research, startups, path] of cases) {
  test(`company describes AtonotA and links to its investment approach in ${locale}`, () => {
    const copy = readFileSync(`src/content/pages/company/${locale}.md`, 'utf8')
      .replace(/<!-- demo -->[\s\S]*?<!-- \/demo -->/g, '');
    assert.ok(copy.includes(research));
    assert.ok(copy.includes(startups));
    assert.ok(copy.includes(`ext:atonota/${path}`));
  });
}
