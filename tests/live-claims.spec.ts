import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

// IP-B55: the site must match the live service at https://pass.idpass.dev/realms/platform.
// Measured on 25 Dec 2026: pass.idpass.dev has a DNS record, a valid certificate and a working
// OIDC discovery document. api.idpass.dev has no DNS record. Evidence: docs/kanit/ip-b55-canli-karsilastirma.md.
const ROOT = new URL('..', import.meta.url).pathname;
const LOCALES = ['tr-TR', 'en-GB', 'de-DE'] as const;
const read = (path: string) => readFileSync(join(ROOT, path), 'utf8');

const statusRecord = () => JSON.parse(read('src/content/resources/development-status/record.json'));
type Row = { req: string; title: Record<string, string>; why?: Record<string, string> };
const rows = (group: 'ready' | 'progress' | 'planned'): Row[] => statusRecord().roadmap[group];

test.describe('site claims match the live service', () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== 'chromium', 'Static check.');
  });

  test('the live sign-in address is listed as ready, not as missing', () => {
    const isLogin = (r: Row) => r.req === 'G-158' && r.title['en-GB'].includes('{{LOGIN_HOST}}');
    expect(rows('ready').some(isLogin)).toBe(true);
    expect(rows('planned').some(isLogin)).toBe(false);
    for (const r of rows('planned')) {
      for (const l of LOCALES) expect(r.why?.[l] ?? '').not.toMatch(/DNS/);
    }
  });

  test('rows whose code is on the main branch are not listed as unwritten', () => {
    const planned = rows('planned').map((r) => r.title['en-GB']);
    expect(planned).not.toContain('Sign-in with Facebook and X');
    expect(planned).not.toContain('DNS check of the company domain');
    expect(planned.some((t) => t.startsWith('Account recovery'))).toBe(false);
  });

  test('no page says the API address already runs', () => {
    const files = ['products/idp-pass', 'resources/news-brand-decisions'].flatMap((dir) =>
      LOCALES.map((l) => `src/content/${dir}/${l}.md`),
    );
    const runs = [/API `\{\{API_HOST\}\}` adres(inde çalışır|ini kullanır)/, /API runs at `\{\{API_HOST\}\}`/, /API address is `\{\{API_HOST\}\}`/, /läuft unter `\{\{API_HOST\}\}`/, /API-Gateways ist `\{\{API_HOST\}\}`/];
    for (const f of files) {
      const text = read(f);
      for (const re of runs) expect(text, f).not.toMatch(re);
    }
  });
});

// IP-B38: the sub-processor pages list the real providers, never invented company names.
// The real list is the IP-B38 decision in atonota/idpass: docs/kararlar/ip-b38-veri-ve-destek-kosullari.md.
test.describe('sub-processor list matches the IP-B38 decision', () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== 'chromium', 'Static check.');
  });

  const page = (l: string) => read(`src/content/pages/subprocessors/${l}.md`);
  const nameColumn = (text: string) =>
    text
      .split('\n')
      .filter((line) => line.startsWith('| ') && !line.startsWith('|---'))
      .slice(1)
      .map((line) => line.split('|')[1].trim());

  // The hosting provider's name is on the white label deny list (src/lib/deny-list.mjs), so the
  // first row describes it by its data centre location instead of naming it.
  const HOSTING_ROW: Record<(typeof LOCALES)[number], string> = {
    'tr-TR': "Almanya'daki veri merkezi işletmecisi (AB)",
    'en-GB': 'Hosting provider with data centres in Germany (EU)',
    'de-DE': 'Rechenzentrumsbetreiber in Deutschland (EU)',
  };

  test('every language lists the hosting provider, Resend, Cloudflare and GitHub Pages and nothing else', () => {
    for (const l of LOCALES) {
      expect(nameColumn(page(l)), l).toEqual([HOSTING_ROW[l], 'Resend', 'Cloudflare', 'GitHub Pages']);
    }
  });

  test('no invented company name is left', () => {
    for (const l of LOCALES) {
      for (const name of ['Kranichpost', 'Fernhill', 'Kuura']) expect(page(l), l).not.toContain(name);
    }
  });

  test('the breach notice promises no fixed time the providers do not back', () => {
    // The e-mail and DNS providers' public DPAs (checked 25 Dec 2026) promise breach notice only
    // without undue delay. A fixed 24-hour promise would not be backed. Evidence: IP-B38 decision.
    const promises = { 'tr-TR': 'gecikmeden haber veririz', 'en-GB': 'without undue delay', 'de-DE': 'unverzüglich' };
    for (const l of LOCALES) {
      const f = `src/content/pages/data_processing/${l}.md`;
      const text = read(f);
      expect(text, f).not.toMatch(/24 (saat|hours|Stunden)/);
      expect(text, f).toContain(promises[l]);
    }
  });
});
