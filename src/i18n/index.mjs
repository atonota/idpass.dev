// Message lookup and locale-aware formatting. Every interface string lives in the message files;
// sentences are whole and use named placeholders. Dates, numbers and plurals go through Intl.
// With PSEUDO_LOCALE=1 at build time every message is pseudo-localised: accented letters and
// about 40 percent more text, to test layouts against longer translations.

import de from './de-DE.json';
import en from './en-GB.json';
import tr from './tr-TR.json';

export const MESSAGES = { 'de-DE': de, 'en-GB': en, 'tr-TR': tr };

const PSEUDO = typeof process !== 'undefined' && process.env.PSEUDO_LOCALE === '1';
const ACCENT = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', A: 'Á', E: 'É', I: 'Í', O: 'Ó', U: 'Ú', c: 'ç', n: 'ñ', s: 'š', z: 'ž', y: 'ý' };

/** Accents the letters and adds about 40 percent filler in short words that wrap like real ones. */
export function pseudo(text) {
  const accented = text
    .split(/(\{\w+\})/)
    .map((part) => (/^\{\w+\}$/.test(part) ? part : [...part].map((ch) => ACCENT[ch] ?? ch).join('')))
    .join('');
  const words = [];
  for (let left = Math.ceil(text.length * 0.4); left > 0; left -= 7) words.push('ẍ'.repeat(Math.min(6, left)));
  return words.length ? `${accented} ${words.join(' ')}` : accented;
}

function lookup(locale, key) {
  const value = key.split('.').reduce((node, part) => (node == null ? undefined : node[part]), MESSAGES[locale]);
  if (value === undefined || value === '') throw new Error(`Missing message "${key}" for ${locale}`);
  return value;
}

const fill = (text, vars) => text.replace(/\{(\w+)\}/g, (all, name) => (name in vars ? String(vars[name]) : all));

/** Message text with named placeholders filled in. */
export function t(locale, key, vars = {}) {
  const value = lookup(locale, key);
  if (typeof value !== 'string') throw new Error(`Message "${key}" is not a string`);
  return fill(PSEUDO ? pseudo(value) : value, vars);
}

/** Plural message: the file holds one text per Intl plural category. */
export function plural(locale, key, count) {
  const value = lookup(locale, key);
  const text = value[new Intl.PluralRules(locale).select(count)] ?? value.other;
  return fill(PSEUDO ? pseudo(text) : text, { count: new Intl.NumberFormat(locale).format(count) });
}

/** Long date with weekday, in the page locale. ISO dates are read as calendar days (UTC). */
export function formatDate(locale, iso) {
  return new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}

/** Locale-aware comparison for sorting titles. */
export const collator = (locale) => new Intl.Collator(locale, { sensitivity: 'base' });
