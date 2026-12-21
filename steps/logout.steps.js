
import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixtures.js';

const { Given, When, Then } = createBdd(test);

Given('Admin is logged into the application', async ({ loginPageFixture }) => {

    await loginPageFixture.launchURL();

    await loginPageFixture.login(
        process.env.LMS_USERNAME,
        process.env.LMS_PASSWORD,
        process.env.LMS_ROLE
    );
});

Given('Admin is in home page', async ({ homePageFixture }) => {

    await homePageFixture.verifyHomePageDisplay();
});

When('Admin clicks on the logout in the menu bar', async ({ homePageFixture }) => {

    await homePageFixture.logout();
});

Then('Admin should be redirected to login page', async ({ loginPageFixture }) => {

    await loginPageFixture.verifyInstructionMsg();
});
