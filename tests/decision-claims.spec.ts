import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

// The site must say what the owner's recorded decisions say (idpass repository, docs/kararlar/).
// IP-S01: monthly availability at least 99.5%, data loss at most 24 hours, recovery at most 4 hours.
// IP-E11: no certificate promise, no external audit report, no support response-time promise.
// Checked on 25 Dec 2026, when the IP-F06 go-live review found these pages out of line.
const ROOT = new URL('..', import.meta.url).pathname;
const LOCALES = ['tr-TR', 'en-GB', 'de-DE'] as const;
const read = (path: string) => readFileSync(join(ROOT, path), 'utf8');
const page = (dir: string, l: string) => read(`src/content/pages/${dir}/${l}.md`);

test.describe('site claims match the recorded decisions', () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== 'chromium', 'Static check.');
  });

  test('the trust centre states the IP-S01 availability, recovery and data-loss targets', () => {
    for (const l of LOCALES) {
      const text = page('trust', l);
      expect(text, l).not.toMatch(/99[,.]9\b|99[,.]95/);
      expect(text, l).toMatch(/99[,.]5/);
      expect(text, l).toMatch(/24/);
      expect(text, l).not.toMatch(/15 (dakika|minutes|Minuten)/);
      expect(text, l).not.toMatch(/alpha, beta, rc/);
    }
  });

  test('no page promises a certificate or an external audit report', () => {
    for (const dir of ['governance', 'data_processing', 'trust']) {
      for (const l of LOCALES) expect(page(dir, l), `${dir} ${l}`).not.toMatch(/ISO\/IEC 27001|\(Demo\)|SOC 2|BSI C5|TISAX/);
    }
    for (const l of LOCALES) expect(read(`src/i18n/${l}.json`), l).not.toMatch(/\(Demo\)/);
  });

  test('the support page promises channels, not response times or round-the-clock phone support', () => {
    for (const l of LOCALES) {
      const text = page('support', l);
      expect(text, l).not.toMatch(/30 (dakika|minutes|Minuten)|\b[0-9]+ (saat|hours|Stunden)\s*\|/);
      expect(text, l).not.toMatch(/gece gündüz|round the clock|around the clock|24\/7|rund um die Uhr/i);
    }
  });
});
