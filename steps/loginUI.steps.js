
import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixtures.js';
import { expect } from '@playwright/test';

const { Given, Then } = createBdd(test);

Given('Admin is on the browser', async ({page}) => {
    await expect(page).toHaveURL(/.*/);
});


Then('Admin should land on the login page', async ({ loginPageFixture }) => {
    await loginPageFixture.verifyLoginPage();
});

Then('Admin should see LMS - Learning Management System', async ({ loginPageFixture }) => {
    await loginPageFixture.verifyApplicationImage();
});

Then('Admin should see Application Logo', async ({ loginPageFixture }) => {
    await loginPageFixture.verifyApplicationImage();
});

Then('Admin should see company name below the app name', async ({ loginPageFixture }) => {
    await loginPageFixture.verifyApplicationImage();
});

Then('Admin should see {string}', async ({ loginPageFixture }, expectedText) => {
    await loginPageFixture.verifyInstructionText(expectedText);
});

Then('Admin should see two text field', async ({ loginPageFixture }) => {
    await loginPageFixture.verifyTwoInputFields();
});

Then('Admin should see one dropdown', async ({ loginPageFixture }) => {
    await loginPageFixture.verifyRoleDropdown();
});

Then('Admin should see {string} in the first text field', async ({ loginPageFixture }, expectedText) => {
    await loginPageFixture.verifyUserNameLabel(expectedText);
});

Then('Admin should see {string} in the second text field', async ({ loginPageFixture }, expectedText) => {
    await loginPageFixture.verifyPasswordLabel(expectedText);
});

Then('Admin should see asterisk mark\\(*) symbol next to text for user field', async ({ loginPageFixture }) => {
    await loginPageFixture.verifyUserNameAsterisk();
});

Then('Admin should see asterisk mark symbol next to password text', async ({ loginPageFixture }) => {
    await loginPageFixture.verifyPasswordAsterisk();
});

Then('Admin should see {string} placeholder in dropdown', async ({ loginPageFixture }, expectedText) => {
    await loginPageFixture.verifyRolePlaceholder(expectedText);
});

Then('Admin should see login button', async ({ loginPageFixture }) => {
    await loginPageFixture.verifyLoginButton();
});
