import { defineConfig } from '@playwright/test';

const PORT = 4183;

/**
 * Screen tests: they play the production build (`npm run build` first) in a real browser.
 * They use the Chrome that is already installed, also on GitHub's machines, so nothing is downloaded.
 */
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : 3,
  timeout: 30_000,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: 'chrome',
    locale: 'es-CR',
    viewport: { width: 1366, height: 657 },
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `npx vite preview --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
  },
});
