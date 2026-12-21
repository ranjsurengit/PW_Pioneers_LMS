import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { test } from '../fixtures/fixtures.js';

const { Given, When, Then } = createBdd(test);

Given('Admin gives the valid LMS portal URL', async ({loginPageFixture}) => {
  // Step: Given Admin gives the valid LMS portal URL
  // From: features\Home.feature:8:7
  await loginPageFixture.launchURL();
  //await page.goto(process.env.LMS_BASE_URL);
  // console.log('LMS URL:', process.env.LMS_BASE_URL);
  // console.log('Current URL:', page.url());
  // console.log('Page title:', await page.title());
});

//Given('Admin is on login Page', async ({}) => {
  // Step: Given Admin is on login Page
  // From: features\Home.feature:12:13

//});

//When('Admin clicks login in button after entering a valid credential', async ({}) => {
  // Step: Admin clicks login in button after entering a valid credential
  // From: features\Home.feature:13:13
  //await loginPageFixture.launchURL();
  //await page.goto('/');
//});

Then('Admin should see LMS -Learning management system as title', async ({homePageFixture}) => {
  // Step: Then Admin should see LMS -Learning management system as title
  // From: features\Home.feature:14:13
  await homePageFixture.verifyAppTitle();
});

Then('LMS title should be on the top left corner of page', async ({homePageFixture}) => {
  // Step: Then LMS title should be on the top left corner of page
  // From: features\Home.feature:20:13
  await homePageFixture.verifyAppTitleAlignment();
});

Then('Admin should see correct spelling in navigation bar text', async ({homePageFixture}) => {
  // Step: Then Admin should see correct spelling in navigation bar text
  // From: features\Home.feature:26:13
  await homePageFixture.verifyNavBarElementsName();
});

Then('Admin should see correct spelling and space in LMS title', async ({homePageFixture}) => {
  // Step: Then Admin should see correct spelling and space in LMS title
  // From: features\Home.feature:32:13
  await homePageFixture.verifyAppTitleTxtSpelling();
});

Then('Admin should see the navigation bar text on the top right side', async ({homePageFixture}) => {
  // Step: Then Admin should see the navigation bar text on the top right side
  // From: features\Home.feature:38:13
  await homePageFixture.verifyNavBarElementsAlignment();
});

Then('Admin should see home in the 1st place', async ({homePageFixture}) => {
  // Step: Then Admin should see home in the 1st place
  // From: features\Home.feature:44:13
  const position = await homePageFixture.verifyNavBarElementsOrder('Home');
  expect(position).toBe('1st place');
});

Then('Admin should see program in the 2nd place', async ({homePageFixture}) => {
  // Step: Then Admin should see program in the 2nd place
  // From: features\Home.feature:50:13
  const position = await homePageFixture.verifyNavBarElementsOrder('Program');
  expect(position).toBe('2nd place');
});

Then('Admin should see batch in the  3rd place', async ({homePageFixture}) => {
  // Step: Then Admin should see batch in the  3rd place
  // From: features\Home.feature:56:13
  const position = await homePageFixture.verifyNavBarElementsOrder('Batch');
  expect(position).toBe('3rd place');
});

Then('Admin should see logout in the 5th place', async ({homePageFixture}) => {
  // Step: Then Admin should see logout in the 5th place
  // From: features\Home.feature:62:13
  const position = await homePageFixture.verifyNavBarElementsOrder('Logout');
  expect(position).toBe('5th place');
});

Then('Admin should see welcome message with user name and role', async ({homePageFixture}) => {
  // Step: Then Admin should see welcome message with user name and role
  // From: features\Home.feature:68:13
  await homePageFixture.verifyWlecomMessageAvailablity();
});

Then('Admin should see bar chart for Active and inactive user', async ({homePageFixture}) => {
  // Step: Then Admin should see bar chart for Active and inactive user
  // From: features\Home.feature:74:13
  await homePageFixture.verifyBarChartAvailability();
});

Then('Admin should see user count', async ({homePageFixture}) => {
  // Step: Then Admin should see user count
  // From: features\Home.feature:80:13
  await homePageFixture.verifyCountCardAvailability('User');
});

Then('Admin should see Program count', async ({homePageFixture}) => {
  // Step: Then Admin should see Program count
  // From: features\Home.feature:87:13
  await homePageFixture.verifyCountCardAvailability('Program');
});

Then('Admin should see Staff count', async ({homePageFixture}) => {
  // Step: Then Admin should see Staff count
  // From: features\Home.feature:94:13
  await homePageFixture.verifyCountCardAvailability('Staff');
});

Then('Admin should see batch  count', async ({homePageFixture}) => {
  // Step: Then Admin should see batch  count
  // From: features\Home.feature:100:13
  await homePageFixture.verifyCountCardAvailability('Batch');
});

Then('Admin should see the Staff Data table', async ({homePageFixture}) => {
  // Step: Then Admin should see the Staff Data table
  // From: features\Home.feature:107:13
  await homePageFixture.verifyStaffTableAvailability();
});

Then('Admin should see the headers #, First Name, Last Name, Phone in the Staff Data table', async ({homePageFixture}) => {
  // Step: Then Admin should see the headers #, First Name, Last Name, Phone in the Staff Data table
  // From: features\Home.feature:113:13
  await homePageFixture.verifyStaffTableHeaderElements();
});
