import { expect, test } from '@playwright/test';
import { splitTerms } from '../src/lib/terms.mjs';

// Code and product names written in camel case (TypeScript, JavaScript, GitHub) are never hyphenated.
// The page head marks them, so the German hyphenation dictionary cannot split them. Static check.
test.beforeEach(({}, info) => test.skip(info.project.name !== 'chromium', 'Static check.'));

test('camel case code and product names are marked as terms', () => {
  expect(splitTerms('Junior Frontend-Entwickler (React, TypeScript) (m/w/d)')).toEqual([
    { text: 'Junior Frontend-Entwickler (React, ', term: false },
    { text: 'TypeScript', term: true },
    { text: ') (m/w/d)', term: false },
  ]);
  expect(splitTerms('JavaScript und GitHub').filter((p) => p.term).map((p) => p.text)).toEqual(['JavaScript', 'GitHub']);
});

test('ordinary words, compounds and capitals are not terms', () => {
  for (const text of ['Nutzungsbedingungen', 'Full-Stack-Entwickler', 'API und SDK', 'Mid-Level', 'idp pass', '']) {
    expect(splitTerms(text).some((p) => p.term), text).toBe(false);
  }
  expect(splitTerms('Nutzungsbedingungen')).toEqual([{ text: 'Nutzungsbedingungen', term: false }]);
});
