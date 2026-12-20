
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
    
    //Verify Dashboard and Logout availability
    await expect(page.getByText('Dashboard', { exact: true })).toBeVisible({ timeout: 15000 });
    await expect(page.getByText('Logout', { exact: true })).toBeVisible();

    // Verify that the authentication token exists
    //const token = await page.evaluate(() => sessionStorage.getItem('token'));
    //expect(token).toBeTruthy();
    
    //Verify Welcome message availability
    //await expect(homePage.getWelcomeMessage(process.env.LMS_USERNAME)).toBeVisible({ timeout: 15000 });

    await saveSessionStorage(page);

    await page.context().storageState({path: authFile});
    console.log('Authentication state saved successfully!');

    });
