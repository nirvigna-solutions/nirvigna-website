import { defineConfig, devices } from '@playwright/test';

/**
 * Live smoke test against production https://nirvigna.co (`npm run test:live`).
 * Separate from playwright.config.ts: no local servers, its own test folder, Chromium only, one viewport.
 * HTTPS errors are never ignored, so a wrong or expired certificate fails the run.
 * Used by .github/workflows/live-check.yml; `npm run test:e2e` never runs these tests.
 */
export default defineConfig({
  testDir: './tests-live',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  // Network blips only; a certificate or redirect fault fails every attempt.
  retries: process.env.CI ? 2 : 0,
  timeout: 30_000,
  reporter: 'list',
  use: { ignoreHTTPSErrors: false, trace: 'retain-on-failure' },
  projects: [{ name: 'live-chromium', use: { ...devices['Desktop Chrome'] } }],
});
