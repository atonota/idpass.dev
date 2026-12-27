import { defineConfig, devices } from '@playwright/test';
import { CLOSED, STORAGE_KEY } from 'bulunabilirlik/language';
import { CONSENT_STORAGE_KEY, SITE_BASE } from './src/site.config.mjs';

// Pseudo-localisation run: build with "npm run build:pseudo" first. Every message string is about
// 40 percent longer and accented; layouts must still hold at 320, 375, 768 and 1366 px.
const PORT = process.env.PW_PORT ? Number(process.env.PW_PORT) : 4332;

export default defineConfig({
  testDir: './tests',
  testMatch: '**/pseudo.spec.ts',
  workers: 1,
  retries: 0,
  reporter: process.env.CI ? [['github']] : [['list']],
  timeout: 180_000,
  use: {
    baseURL: `http://127.0.0.1:${PORT}${SITE_BASE}/`,
    // A closed language window and a stored cookie choice keep both out of the layout checks.
    storageState: {
      cookies: [],
      origins: [{ origin: `http://127.0.0.1:${PORT}`, localStorage: [{ name: STORAGE_KEY, value: CLOSED }, { name: CONSENT_STORAGE_KEY, value: JSON.stringify({ v: 1, date: new Date().toISOString(), analytics: false, marketing: false }) }] }],
    },
  },
  webServer: {
    command: `ASTRO_OUT_DIR=./dist-pseudo npx astro preview --ignore-lock --host 127.0.0.1 --port ${PORT}`,
    url: `http://127.0.0.1:${PORT}${SITE_BASE}/`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
