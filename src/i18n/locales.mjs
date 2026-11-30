// Locales in the owner's order (30 Nov 2026): German is the default and source language,
// then British English, then Turkish. The order drives the language selector and hreflang.

export const LOCALES = [
  { code: 'de-DE', prefix: 'de', name: 'Deutsch' },
  { code: 'en-GB', prefix: 'en-gb', name: 'English (UK)' },
  { code: 'tr-TR', prefix: 'tr', name: 'Türkçe' },
];

export const DEFAULT_LOCALE = 'de-DE';
export const LOCALE_CODES = LOCALES.map((l) => l.code);
export const localeByCode = (code) => {
  const found = LOCALES.find((l) => l.code === code);
  if (!found) throw new Error(`Unknown locale: ${code}`);
  return found;
};
