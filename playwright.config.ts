// M5 Playwright configuration (m5-automation/docs/m5-automation-plan.md v0.3 §4, §8).
import { defineConfig, devices } from '@playwright/test';
import { ADMIN_STATE, BASE_URL } from './m5-automation/automation/support/env';

// One id per run, inherited by every worker; each run writes to its own folders (nothing is overwritten).
process.env.M5_RUN_ID ??= new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
const RUN_ID = process.env.M5_RUN_ID;

const chromium = { ...devices['Desktop Chrome'], viewport: { width: 1920, height: 1080 } };
const asAdmin = { ...chromium, storageState: ADMIN_STATE };

export default defineConfig({
  testDir: 'm5-automation/automation',
  outputDir: `test-results/${RUN_ID}/output`,
  fullyParallel: false,
  workers: 1, // one shared demo, a serial data chain, no load on the demo
  retries: 0, // failures stay visible for qa-automation-healing
  forbidOnly: true,
  timeout: 180_000,
  expect: { timeout: 10_000 },
  reporter: [
    ['list'],
    // raw results stay git-ignored (they can hold page text); m5-automation/scripts/build-report.mjs publishes checked derivatives
    ['json', { outputFile: `test-results/${RUN_ID}/results.json` }],
    ['html', { outputFolder: `playwright-report/${RUN_ID}`, open: 'never' }],
  ],
  use: {
    baseURL: BASE_URL,
    actionTimeout: 20_000,
    navigationTimeout: 60_000,
    trace: 'retain-on-failure', // turned off in the specs that type passwords; traces stay local (git-ignored)
    screenshot: 'off', // cannot mask the demo credentials; m5-automation/automation/fixtures takes masked screenshots instead
    video: 'off',
  },
  projects: [
    { name: 'setup', testMatch: /setup[\\/]auth\.setup\.ts/, use: chromium },
    { name: 'readonly', testMatch: /specs[\\/]readonly[\\/].*\.spec\.ts/, dependencies: ['setup'], use: asAdmin },
    { name: 'data-setup', testMatch: /setup[\\/]data\.setup\.ts/, dependencies: ['setup'], teardown: 'data-teardown', use: asAdmin },
    { name: 'data-teardown', testMatch: /setup[\\/]data\.teardown\.ts/, use: asAdmin },
    { name: 'data', testMatch: /specs[\\/]data[\\/].*\.spec\.ts/, dependencies: ['data-setup'], use: asAdmin },
  ],
});
