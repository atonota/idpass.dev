import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { expect, test } from '@playwright/test';
import { AI, CORE, deniedIn, words } from '../src/lib/deny-list.mjs';
import { scan } from '../scripts/check-deny.mjs';

// White label guard (owner's order, 1 December 2026): no name of the software, vendors or hosting the
// product is built or run on reaches a visitor or a crawler. The deny list holds SHA-256 hashes only;
// the clear list is kept outside this public repository. Static checks, one engine is enough.
test.beforeEach(({}, info) => test.skip(info.project.name !== 'chromium', 'Static check.'));

test('the deny list stores SHA-256 hashes only', () => {
  expect(CORE.size).toBeGreaterThanOrEqual(15);
  expect(AI.size).toBeGreaterThanOrEqual(5);
  for (const h of [...CORE, ...AI]) expect(h).toMatch(/^[0-9a-f]{64}$/);
});

test('words are compared whole, also when joined by "-" or "_"', () => {
  const w = words('Alpha-Beta_Gamma, delta’s: EPSILON');
  for (const x of ['alpha', 'beta', 'gamma', 'alpha-beta_gamma', 'delta', 's', 'epsilon']) expect(w.has(x), x).toBe(true);
});

test('a listed word is found in text, attributes and URLs, without naming it', () => {
  // A made-up word stands in for a banned name: its hash is added for this test only.
  const fake = 'zzqstackname';
  const h = createHash('sha256').update(fake).digest('hex');
  CORE.add(h);
  try {
    expect(deniedIn('Built on ZZQStackName.')).toEqual([h.slice(0, 12)]);
    expect(deniedIn('<a href="/jobs/senior-zzqstackname-dev" data-x="zzqstackname_core">')).toContain(h.slice(0, 12));
    expect(deniedIn('nothing to see here')).toEqual([]);
  } finally {
    CORE.delete(h);
  }
});

test('the issuer path of the live sign-in server is allowed', () => {
  // Owner's decision, 24 Dec 2026: the OIDC guide shows the real issuer path. Only this one path word
  // is allowed. The singular form and every other stack name stay banned.
  expect(deniedIn('https://pass.idpass.dev/realms/platform')).toEqual([]);
  expect(CORE.size).toBeGreaterThanOrEqual(15);
});

test('sources and public files carry no banned name', () => {
  expect([...scan('src', { root: '.' }), ...scan('public')]).toEqual([]);
});

test('the built site carries no banned name', () => {
  test.skip(!existsSync('dist'), 'No build.');
  expect(scan('dist')).toEqual([]);
});
