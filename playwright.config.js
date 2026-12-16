import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Configure Playwright BDD
const testDir = defineBddConfig({
    features: 'features/**/*.feature',
    steps: 'steps/**/*.js',
});

export default defineConfig({

    testDir,

    // Parallel execution
    fullyParallel: true,
    workers: 2,

    // CI configuration
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,

    // Reporting
    reporter: [
        ['html', { outputFolder: 'playwright-report', open: 'never' }],
        ['allure-playwright'],
    ],

    // Common settings for all browsers
    use: {
        baseURL: process.env.BASE_URL,
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
    },

    // Browser configuration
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
});
