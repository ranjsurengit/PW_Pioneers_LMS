import { createBdd } from 'playwright-bdd';
const { Given, When, Then } = createBdd();
import { expect } from '@playwright/test';

Given('Admin gives the valid LMS portal URL', async ({}) => {
  // Step: Given Admin gives the valid LMS portal URL
  // From: features\Home.feature:8:7
});

Given('Admin is on login Page', async ({}) => {
  // Step: Given Admin is on login Page
  // From: features\Home.feature:12:13
});

When('Admin clicks login in button after entering  a valid credential', async ({}) => {
  // Step: When Admin clicks login in button after entering  a valid credential
  // From: features\Home.feature:13:13
});

Then('Admin should see LMS -Learning management system as title', async ({}) => {
  // Step: Then Admin should see LMS -Learning management system as title
  // From: features\Home.feature:14:13
});

Then('LMS title should be on the top left corner of page', async ({}) => {
  // Step: Then LMS title should be on the top left corner of page
  // From: features\Home.feature:20:13
});

Then('Admin should see correct spelling in navigation bar text', async ({}) => {
  // Step: Then Admin should see correct spelling in navigation bar text
  // From: features\Home.feature:26:13
  await homePage.verifyNavBarElementsName();
});

Then('Admin should see correct spelling and space in LMS title', async ({}) => {
  // Step: Then Admin should see correct spelling and space in LMS title
  // From: features\Home.feature:32:13
});

Then('Admin should see the navigation bar text on the top right side', async ({}) => {
  // Step: Then Admin should see the navigation bar text on the top right side
  // From: features\Home.feature:38:13
});

Then('Admin should see home in the 1st place', async ({}) => {
  // Step: Then Admin should see home in the 1st place
  // From: features\Home.feature:44:13
});

Then('Admin should see program in the 2nd place', async ({}) => {
  // Step: Then Admin should see program in the 2nd place
  // From: features\Home.feature:50:13
});

Then('Admin should see batch in the  3rd place', async ({}) => {
  // Step: Then Admin should see batch in the  3rd place
  // From: features\Home.feature:56:13
});

Then('Admin should see logout in the 5th place', async ({}) => {
  // Step: Then Admin should see logout in the 5th place
  // From: features\Home.feature:62:13
});

Then('Admin should see welcome message with user name and role', async ({}) => {
  // Step: Then Admin should see welcome message with user name and role
  // From: features\Home.feature:68:13
});

Then('Admin should see bar chart for Active and inactive user', async ({}) => {
  // Step: Then Admin should see bar chart for Active and inactive user
  // From: features\Home.feature:74:13
});

Then('Admin should see user count', async ({}) => {
  // Step: Then Admin should see user count
  // From: features\Home.feature:80:13
});

Then('Admin should see Program count', async ({}) => {
  // Step: Then Admin should see Program count
  // From: features\Home.feature:87:13
});

Then('Admin should see Staff count', async ({}) => {
  // Step: Then Admin should see Staff count
  // From: features\Home.feature:94:13
});

Then('Admin should see batch  count', async ({}) => {
  // Step: Then Admin should see batch  count
  // From: features\Home.feature:100:13
});

Then('Admin should see the Staff Data table', async ({}) => {
  // Step: Then Admin should see the Staff Data table
  // From: features\Home.feature:107:13
});

Then('Admin should see the headers in the Staff Data table', async ({}, dataTable) => {
  // Step: Then Admin should see the headers in the Staff Data table
  // From: features\Home.feature:113:13
});
