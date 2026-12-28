import { availableParallelism } from 'node:os';
import { defineConfig, devices } from '@playwright/test';

const port = 4322;

// Runs against the production build in ../dist, served as a static host would serve it.
export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  workers: Math.max(1, Math.min(8, Math.floor(availableParallelism() / 2))),
  forbidOnly: !!process.env['CI'],
  reporter: [['list']],
  outputDir: '../test-results/app',
  use: { ...devices['Desktop Chrome'], baseURL: `http://127.0.0.1:${port}`, viewport: { width: 1280, height: 800 }, timezoneId: 'America/Toronto', trace: 'retain-on-failure',
    // Set CHROMIUM_PATH to use a browser that is already installed.
    launchOptions: { executablePath: process.env['CHROMIUM_PATH'] } },
  // The tests buy from a fixed copy of the catalog checked on 2026-12-27, so a price refresh changes no result.
  webServer: { command: `node ../tools/catalog/build.ts --source e2e/fixtures/catalog.source.json --out ../test-results/fixture-catalog && node ../tools/build/serve.ts --port ${port} --catalog ../test-results/fixture-catalog`, port, reuseExistingServer: false, timeout: 30_000 },
});
