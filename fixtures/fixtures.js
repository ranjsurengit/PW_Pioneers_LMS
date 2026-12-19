
import { test as base } from 'playwright-bdd';

import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';
//import { ProgramPage } from '../pages/ProgramPage.js';

import { loadSessionStorage } from '../setup/sessionStorage.js';

export const test = base.extend({

    // Restore sessionStorage only for authenticated projects
    page: async ({ context }, use, testInfo) => {

        if (testInfo.project.name.startsWith('authenticated-')) {
            await loadSessionStorage(context, process.env.LMS_BASE_URL);
        }

        const page = await context.newPage();

        await use(page);

        await page.close();
    },

    loginPageFixture: async ({ page }, use) => {
        const loginPageObj = new LoginPage(page);
        await use(loginPageObj);
    },

    homePageFixture: async ({ page }, use) => {
        const homePageObj = new HomePage(page);
        await use(homePageObj);
    },

    loginDataFixture: async ({}, use) => {
        const loginDataEmptyObj = {};
        await use(loginDataEmptyObj);
    },

    /*programPageFixture: async ({ page }, use) => {
        const programPageObj = new ProgramPage(page);
        await use(programPageObj);
    },*/

});

export { expect } from '@playwright/test';
