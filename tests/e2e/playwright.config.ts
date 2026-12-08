import { defineConfig, devices } from '@playwright/test';
import { mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * Browser checks of the paths people take: the marketing site and its form, the web app's search and listing,
 * and Klyr Admin's leads. Runs against built apps (`pnpm build` first) and a migrated, seeded database.
 */
export const OUT = fileURLToPath(new URL('./.out/', import.meta.url));
export const API_LOG = `${OUT}api.log`;
// Workers load this file too; only the main process starts from a clean folder.
if (!process.env.TEST_WORKER_INDEX) rmSync(OUT, { recursive: true, force: true });
mkdirSync(`${OUT}leads`, { recursive: true });

const root = fileURLToPath(new URL('../../', import.meta.url));
const env = { ...process.env, NODE_ENV: 'production' } as Record<string, string>;
export const PORTS = { api: 4400, web: 4401, admin: 4402, site: 4403 } as const;
export const URLS = { api: `http://localhost:${PORTS.api}`, site: `http://localhost:${PORTS.site}`, web: `http://localhost:${PORTS.web}`, admin: `http://localhost:${PORTS.admin}` };
export const INBOX_PASSWORD = 'e2e-only-password';

export default defineConfig({
  testDir: './specs',
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  timeout: 60_000,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  outputDir: `${OUT}results`,
  use: { trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'], ...(process.env.CHROMIUM_PATH ? { launchOptions: { executablePath: process.env.CHROMIUM_PATH } } : {}) } }],
  webServer: [
    {
      // The API in development mode prints email codes to its log, which the tests read.
      command: `node dist/main.js > ${API_LOG} 2>&1`,
      cwd: `${root}apps/api`,
      url: `${URLS.api}/health`,
      env: { ...env, NODE_ENV: 'development', SMTP_URL: '', API_PORT: String(PORTS.api), RATE_LIMIT_SCALE: '1000', CORS_ORIGINS: [URLS.web, URLS.admin, URLS.site].join(',') },
      reuseExistingServer: false,
      timeout: 60_000,
    },
    {
      command: `npx next start -p ${PORTS.site}`,
      cwd: `${root}apps/site`,
      url: URLS.site,
      env: { ...env, LEADS_DIR: OUT, LEADS_INBOX_PASSWORD: INBOX_PASSWORD },
      reuseExistingServer: false,
      timeout: 60_000,
    },
    {
      command: `npx next start -p ${PORTS.web}`,
      cwd: `${root}apps/web`,
      url: `${URLS.web}/welcome`,
      env: { ...env, API_URL: URLS.api },
      reuseExistingServer: false,
      timeout: 60_000,
    },
    {
      command: `npx next start -p ${PORTS.admin}`,
      cwd: `${root}apps/admin`,
      url: `${URLS.admin}/signin`,
      env: { ...env, API_URL: URLS.api },
      reuseExistingServer: false,
      timeout: 60_000,
    },
  ],
});
