import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  // 1 worker berarti antriannya cuam 1 jalur. 1 worker lambat tapi stabil
  workers: 1,
  globalSetup: './global-setup.ts',
  reporter: [
    ['list'],
    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
        detail: true,
        suiteTitle: true,
      },
    ],
    ['./utils/ai-summary-reporter.ts'],
  ],

  use: {
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'on',
    video: 'retain-on-failure',
    actionTimeout: 30000,
  },

  // browser
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],

  timeout: 60000,
});