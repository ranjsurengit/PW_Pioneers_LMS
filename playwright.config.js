
import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import dotenv from 'dotenv';

dotenv.config();

// BDD configuration
const testDir = defineBddConfig({
  features: 'features/**/*.feature',
  steps: 'steps/**/*.js',
});

// Authentication file
const AUTH_FILE = 'playwright/.auth/admin.json';

export default defineConfig({
  testDir,

  // Common test settings
  fullyParallel: true,
  workers: 2,

  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,

  // Reporters
  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright'],
  ],

  // Common browser settings
  use: {
    baseURL: process.env.LMS_BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  // Browser and authentication projects
  projects: [
    // Login and Logout tests - fresh browser contexts
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },

    // Setup project - login and save authentication state
    {
      name: 'setup',
      testDir: './setup',
      testMatch: '**/auth.setup.js',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    // Authenticated tests - reuse saved authentication state
    {
      name: 'authenticated-chromium',
      grep: /@authenticated/,
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: AUTH_FILE,
      },
    },
    {
      name: 'authenticated-firefox',
      grep: /@authenticated/,
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Firefox'],
        storageState: AUTH_FILE,
      },
    },
    {
      name: 'authenticated-webkit',
      grep: /@authenticated/,
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Safari'],
        storageState: AUTH_FILE,
      },
    },
  ],
});
