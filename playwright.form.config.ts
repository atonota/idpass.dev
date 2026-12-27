import { defineConfig, devices } from '@playwright/test';
import { CLOSED, STORAGE_KEY } from 'bulunabilirlik/language';
import { CONSENT_STORAGE_KEY, CONTACT_CHANNELS, SITE_BASE } from './src/site.config.mjs';

// The two contact states on dev servers (npm run test:form). The first server has a form endpoint and
// runs the tests marked @form; the second has none and runs those marked @sample. The dev server is used
// because it also shows the sample pages (speak up, job adverts), which no build contains. The endpoint
// is a reserved example address; the tests answer its requests themselves, so nothing leaves the machine.
if (!CONTACT_CHANNELS.form_endpoint) throw new Error('FORM_ENDPOINT is empty: run "npm run test:form".');
const FORM_PORT = process.env.PW_PORT ? Number(process.env.PW_PORT) : 4333;
const MAIL_PORT = FORM_PORT + 1;

const server = (port: number, endpoint: string) => ({
  command: `npx astro dev --ignore-lock --host 127.0.0.1 --port ${port}`,
  url: `http://127.0.0.1:${port}${SITE_BASE}/de`,
  env: { FORM_ENDPOINT: endpoint },
  reuseExistingServer: false,
  timeout: 120_000,
});
// A closed language window and a stored cookie choice keep both out of the way.
const use = (port: number, device: string) => ({
  ...devices[device],
  baseURL: `http://127.0.0.1:${port}${SITE_BASE}/`,
  storageState: {
    cookies: [],
    origins: [{ origin: `http://127.0.0.1:${port}`, localStorage: [{ name: STORAGE_KEY, value: CLOSED }, { name: CONSENT_STORAGE_KEY, value: JSON.stringify({ v: 1, date: new Date().toISOString(), analytics: false, marketing: false }) }] }],
  },
});

export default defineConfig({
  testDir: './tests',
  workers: 1,
  retries: 0,
  reporter: process.env.CI ? [['github']] : [['list']],
  timeout: 180_000,
  expect: { timeout: 10_000 },
  webServer: [server(FORM_PORT, CONTACT_CHANNELS.form_endpoint), server(MAIL_PORT, '')],
  projects: [
    { name: 'chromium', use: use(FORM_PORT, 'Desktop Chrome'), grep: /@form/ },
    { name: 'webkit', use: use(FORM_PORT, 'Desktop Safari'), grep: /@form/ },
    { name: 'chromium-mail', use: use(MAIL_PORT, 'Desktop Chrome'), grep: /@sample/ },
    { name: 'webkit-mail', use: use(MAIL_PORT, 'Desktop Safari'), grep: /@sample/ },
  ],
});
