
import { test, expect } from '@playwright/test';
import 'dotenv/config';
import { saveSessionStorage } from './sessionStorage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { HomePage } from '../pages/HomePage.js';

//const authFile = 'playwright/.auth/admin.json';

import path from 'path';

const authFile = path.resolve('playwright/.auth/admin.json');

test('Authenticate Admin and save storage state', async ({ page }) => 
    {

    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    await loginPage.launchURL();

    await loginPage.login(process.env.LMS_USERNAME,process.env.LMS_PASSWORD,process.env.LMS_ROLE);

    await expect(homePage.getWelcomeMessage(process.env.LMS_USERNAME)).toBeVisible();

    await saveSessionStorage(page);

    await page.context().storageState({path: authFile});
    console.log('Authentication state saved successfully!');

    });
