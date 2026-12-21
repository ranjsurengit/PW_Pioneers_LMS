import { createBdd } from 'playwright-bdd';
//import { expect } from '@playwright/test';
import { ProgramPage } from '../pages/ProgramPage.js';

const { Given, When, Then } = createBdd();

// Background - Admin Login / Authentication
Given('Admin is logged in to LMS Portal', async ({ page }) => {
  await page.goto('/');

  const programPage = new ProgramPage(page);

   // Login only if login page is displayed
  if (await programPage.username.isVisible().catch(() => false)) {
    console.log('Login page displayed - performing login');

    await programPage.login(
      process.env.LMS_USERNAME,
      process.env.LMS_PASSWORD
    );
  } else {
    console.log('Already authenticated - skipping login');

    await programPage.verifyHomePage();
  }
});

  
// Verify home page
Given('Admin is on home page after Login', async ({ page }) => {
  const programPage = new ProgramPage(page);
  await programPage.verifyHomePage();
});

// Click Program navigation
When('Admin clicks {string} on the navigation bar', async ({ page }, menuName) => {
  const programPage = new ProgramPage(page);
  await programPage.clickProgramMenu();
});

// Verify submenu
Then('Admin should see sub menu in menu bar as {string}', async ({ page }, menuName) => {
  const programPage = new ProgramPage(page);
  await programPage.verifySubMenu();
});

// Click Add New Program
When('Admin clicks {string}', async ({ page }, menuName) => {
  const programPage = new ProgramPage(page);
  await programPage.clickAddNewProgram();
});

// Verify Program page
Then('Admin should be navigated to Program page', async ({ page }) => {
  const programPage = new ProgramPage(page);
  await programPage.verifyProgramPage();
});

// TC1: Manage Program heading presence
Then('Admin should see the heading {string}', async ({ page }, heading) => {
  const programPage = new ProgramPage(page);

  await programPage.verifyManageProgramHeading();
});

// TC2: Manage Program heading alignment
Then('Admin should see manage program heading aligned on the left side', async ({ page }) => {
  const programPage = new ProgramPage(page);
  await programPage.verifyManageProgramHeadingLeftAlignment();
});

// TC3: Multiple Delete button state
Then('Admin should see a Delete button in left top is disabled', async ({ page }) => {
    const programPage = new ProgramPage(page);
    await programPage.verifyDeleteButtonDisabled();
  });

// TC4: Search box is displayed
Then('Admin should see Search bar', async ({ page }) => {
    const programPage = new ProgramPage(page);
    await programPage.verifySearchBoxDisplayed();
  });

/*
Then('Admin should see manage program heading aligned on the left side', async ({}) => {
  // Step: Then Admin should see manage program heading aligned on the left side
  // From: features\manageProgramUI.feature:17:5
});

Then('Admin should see search... placeholder text', async ({}) => {
  // Step: Then Admin should see search... placeholder text
  // From: features\manageProgramUI.feature:35:5
});

Then('Admin should see data table with column header on the Manage Program Page as Program Name, Program Description, Program Status, Edit\\/Delete', async ({}) => {
  // Step: Then Admin should see data table with column header on the Manage Program Page as Program Name, Program Description, Program Status, Edit/Delete
  // From: features\manageProgramUI.feature:41:5
});

Then('Admin should see checkbox default state as unchecked beside Program Name column header', async ({}) => {
  // Step: Then Admin should see checkbox default state as unchecked beside Program Name column header
  // From: features\manageProgramUI.feature:47:5
});

Then('Admin should see check box default state as unchecked on the left side in all rows against program name', async ({}) => {
  // Step: Then Admin should see check box default state as unchecked on the left side in all rows against program name
  // From: features\manageProgramUI.feature:53:5
});

Then('Admin should see the sort arrow icon beside to each column header except Edit and Delete', async ({}) => {
  // Step: Then Admin should see the sort arrow icon beside to each column header except Edit and Delete
  // From: features\manageProgramUI.feature:59:5
});

Then('Admin should see the Edit and Delete buttons on each row of the data table', async ({}) => {
  // Step: Then Admin should see the Edit and Delete buttons on each row of the data table
  // From: features\manageProgramUI.feature:65:5
});

Then('Admin should see the text as {string} along with Pagination controls below the table', async ({}, arg) => {
  // Step: Then Admin should see the text as "Showing x to y of z entries" along with Pagination controls below the table
  // From: features\manageProgramUI.feature:71:5
});

Then('Admin should see the footer as {string} z- Total number of records', async ({}, arg) => {
  // Step: Then Admin should see the footer as "In total there are z programs" z- Total number of records
  // From: features\manageProgramUI.feature:80:5
});
*/