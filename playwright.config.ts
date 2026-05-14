import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    trace: 'on-first-retry',
  },

  projects: [
    {
      name: 'web',
      testDir: './tests/web',
      use: { ...devices['Desktop Chrome'], launchOptions: { slowMo: 800 } },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        // No browser — API tests run headlessly via request context
        baseURL: process.env.API_BASE_URL || 'http://localhost:8080',
      },
    },
  ],
});
