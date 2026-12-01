import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { LOCALES } from '../src/i18n/locales.mjs';
import { MESSAGES } from './helpers';

// Static checks of the message files and the glossary.
test.beforeEach(({}, info) => {
  test.skip(info.project.name !== 'chromium', 'Static check.');
});

const keys = (node: any, prefix = ''): string[] =>
  Object.entries(node).flatMap(([k, v]) => (v && typeof v === 'object' && !('one' in (v as any)) ? keys(v, `${prefix}${k}.`) : [`${prefix}${k}`]));

test('message files have the same keys and no empty value', () => {
  const [first, ...rest] = LOCALES.map((l) => ({ code: l.code, keys: keys(MESSAGES[l.code]).sort() }));
  for (const other of rest) expect(other.keys, `${other.code} keys`).toEqual(first.keys);
  for (const l of LOCALES) {
    for (const key of first.keys) {
      const value = key.split('.').reduce((o: any, k) => o?.[k], MESSAGES[l.code]);
      if (typeof value === 'string') expect(value.trim(), `${l.code} ${key}`).not.toBe('');
      else for (const form of ['one', 'other']) expect(String(value[form] ?? '').trim(), `${l.code} ${key}.${form}`).not.toBe('');
    }
  }
});

test('placeholders match across languages', () => {
  const holes = (s: unknown) => (typeof s === 'string' ? (s.match(/\{\w+\}/g) ?? []).sort() : []);
  for (const key of keys(MESSAGES['de-DE'])) {
    const get = (code: string) => key.split('.').reduce((o: any, k) => o?.[k], MESSAGES[code]);
    for (const l of LOCALES) expect(holes(get(l.code)), `${l.code} ${key}`).toEqual(holes(get('de-DE')));
  }
});

test('the ready status uses the owner\'s words', () => {
  // Orchestrator's decision of 1 Dec 2026, following the owner's information architecture.
  expect([MESSAGES['de-DE'].status.ready, MESSAGES['en-GB'].status.ready, MESSAGES['tr-TR'].status.ready]).toEqual(['Verfügbar', 'Available', 'Hazır']);
  const glossary = JSON.parse(readFileSync(new URL('../src/i18n/glossary.json', import.meta.url), 'utf8'));
  const ready = glossary.terms.find((t: any) => t.id === 'ready');
  expect([ready['de-DE'], ready['en-GB'], ready['tr-TR']]).toEqual(['Verfügbar', 'Available', 'Hazır']);
});

test('the theme button uses the same wording as corecore.dev', () => {
  // The same strings on corecore.dev and idp pass. Voice cycle 1 (1 Dec 2026): a Turkish button that
  // names the reader's own action uses the bare form.
  const expected: Record<string, string[]> = {
    'de-DE': ['Helles Design verwenden', 'Dunkles Design verwenden', 'Systemeinstellung verwenden'],
    'en-GB': ['Use the light theme', 'Use the dark theme', 'Use the system theme'],
    'tr-TR': ['Açık temayı kullan', 'Koyu temayı kullan', 'Sistem temasını kullan'],
  };
  for (const [code, words] of Object.entries(expected)) {
    const theme = MESSAGES[code].theme;
    expect([theme.toLight, theme.toDark, theme.toAuto], code).toEqual(words);
  }
});

test('the glossary names every term in all three languages', () => {
  const glossary = JSON.parse(readFileSync(new URL('../src/i18n/glossary.json', import.meta.url), 'utf8'));
  expect(glossary.terms.length).toBeGreaterThan(10);
  for (const term of glossary.terms) for (const l of LOCALES) expect(String(term[l.code] ?? '').trim(), `${term.id} ${l.code}`).not.toBe('');
});
