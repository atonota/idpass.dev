import { defineConfig, devices } from '@playwright/test';
import { CLOSED, STORAGE_KEY } from 'bulunabilirlik/language';
import { CONSENT_STORAGE_KEY, SITE_BASE } from './src/site.config.mjs';

// Tests run against the production build (astro build, then astro preview). PW_PORT picks another
// port when 4331 is taken. Firefox is not part of this project's matrix (owner's rule).
const PORT = process.env.PW_PORT ? Number(process.env.PW_PORT) : 4331;
if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) throw new Error(`Invalid PW_PORT: ${process.env.PW_PORT}`);
export const BASE_URL = `http://127.0.0.1:${PORT}${SITE_BASE}/`;
const stateWith = (...localStorage: Array<{ name: string; value: string }>) => ({ cookies: [], origins: [{ origin: `http://127.0.0.1:${PORT}`, localStorage }] });
const LANGUAGE_CLOSED = { name: STORAGE_KEY, value: CLOSED };
/**
 * Every test starts with a closed language window and a stored cookie choice, so neither covers the
 * page. The consent tests clear the cookie choice only (test.use({ storageState: NO_CONSENT })).
 */
export const CONSENT_GIVEN = stateWith(LANGUAGE_CLOSED, {
  name: CONSENT_STORAGE_KEY,
  value: JSON.stringify({ v: 1, date: new Date().toISOString(), analytics: false, marketing: false }),
});
export const NO_CONSENT = stateWith(LANGUAGE_CLOSED);

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.ts',
  testIgnore: '**/pseudo.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  // One worker by default: several site agents share this machine.
  workers: process.env.PW_WORKERS ? Number(process.env.PW_WORKERS) : 1,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : [['list']],
  timeout: 180_000,
  expect: { timeout: 10_000 },
  use: {
    baseURL: BASE_URL,
    storageState: CONSENT_GIVEN,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: `npx astro preview --ignore-lock --host 127.0.0.1 --port ${PORT}`,
    url: BASE_URL,
    reuseExistingServer: false,
    timeout: 60_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] }, grepInvert: /@touch/ },
    { name: 'webkit', use: { ...devices['Desktop Safari'] }, grepInvert: /@touch/ },
    // Touch profile (emulation, WebKit engine): only scenarios tagged @touch.
    { name: 'iphone-13', use: { ...devices['iPhone 13'] }, grep: /@touch/ },
  ],
});
