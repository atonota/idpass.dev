// Code and product names written in camel case, such as TypeScript or GitHub. The page head wraps them
// in a span that is never hyphenated: Chromium counts the brackets and commas around a word, so a
// 10-letter name in "(React, TypeScript)" reached the hyphenation limit and broke at a line end.

/** A run of letters with a small letter followed by a capital letter inside it. */
const TERM = /(?<![\p{L}\p{N}])\p{L}*\p{Ll}\p{Lu}\p{L}*/gu;

/** The text in order, split into parts; a part with term: true is a code or product name. */
export function splitTerms(text) {
  const parts = [];
  let last = 0;
  for (const m of String(text).matchAll(TERM)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index), term: false });
    parts.push({ text: m[0], term: true });
    last = m.index + m[0].length;
  }
  if (last < text.length || parts.length === 0) parts.push({ text: text.slice(last), term: false });
  return parts;
}
