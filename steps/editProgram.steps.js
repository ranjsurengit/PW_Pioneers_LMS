import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixtures.js';
 //import loginData from '../test-data/loginData.json' with { type: 'json' };
const { Given, When, Then } = createBdd(test);


Given('Admin navigates to program page after logged in', async ({loginPageFixture,homePageFixture}) => {
  // Step: Given Admin navigates to program page after logged in
  // From: features\editProgram.feature:5:5
  await loginPageFixture.launchURL();
  //await homePageFixture.verifyHomePageDisplay();
  await homePageFixture.navigateToProgram();
  
});

Given('Admin is on Program page', async ({programPageFixture}) => {
  // Step: Given Admin is on Program page
  // From: features\editProgram.feature:8:5
  await programPageFixture.verifyManageProgramTitleDisplay();
});

When('Admin clicks on Edit option for particular program', async ({programPageFixture}) => {
  // Step: When Admin clicks on Edit option for particular program
  // From: features\editProgram.feature:9:5
  await programPageFixture.clickEditProgram();
});

Then('Admin should see Program Details dialog', async ({programPageFixture}) => {
  // Step: Then Admin should see Program Details dialog
  // From: features\editProgram.feature:10:5
  await programPageFixture.verifyProgramDetailsDialogDisplay();
});