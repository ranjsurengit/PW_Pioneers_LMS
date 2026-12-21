import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixtures.js';
 import loginData from '../test-data/loginData.json' with { type: 'json' };
const { Given, When, Then } = createBdd(test);




Given('Admin enters the Valid LMS app URL', async ({loginPageFixture}) => {
  // Step: Given Admin enters the Valid LMS app URL
  // From: features\login.feature:5:5
  await loginPageFixture.launchURL();
});

Given('Admin is on login Page', async ({loginPageFixture}) => {
  // Step: Given Admin is on login Page
  // From: features\login.feature:6:5
  await loginPageFixture.verifyInstructionMsg();
});

When('Admin clicks login in button after entering a valid credential', async ({loginPageFixture}) => {
  // Step: When Admin clicks login in button after entering a valid credential
  // From: features\login.feature:9:5
  await loginPageFixture.login(process.env.LMS_USERNAME,process.env.LMS_PASSWORD,process.env.LMS_ROLE);
});

Then('Admin should land on home page', async ({ homePageFixture}) => {
  // Step: Then Admin should land on home page
  // From: features\login.feature:10:5
  await homePageFixture.getWelcomeMessage(process.env.LMS_USERNAME);
});

When('Admin clicks login in button after entering special character in username', async ({loginPageFixture}) => {
  // Step: When Admin clicks login in button after entering special character in username
  // From: features\login.feature:13:5
  const data = loginData.specialCharacterUsername;

    await loginPageFixture.login(
        data.username,
        process.env.LMS_PASSWORD,
        process.env.LMS_ROLE
    );
});

Then('Admin should see Error message {string}', async ({loginPageFixture}, expectedMessage) => {
  // Step: Then Admin should see Error message "Invalid username and password Please try again"
  // From: features\login.feature:14:5
  await loginPageFixture.verifyErrorMessage(expectedMessage);

});

When('Admin has entered only the password and selected a role', async ({loginPageFixture, loginDataFixture}) => {
  // Step: When Admin has entered only the password and selected a role
  // From: features\login.feature:17:5
  /*const data = loginData.emptyUsername;

        loginDataFixture.scenarioData = data;

        await loginPageFixture.login(data.username,process.env.LMS_PASSWORD,process.env.LMS_ROLE);*/
        const data = loginData.emptyUsername;

    await loginPageFixture.login(
        data.username,
        process.env.LMS_PASSWORD,
        process.env.LMS_ROLE
    );
});

When('Admin has entered only the username and selected a role', async ({loginPageFixture}) => {
  // Step: When Admin has entered only the username and selected a role
  // From: features\login.feature:21:5
  const data = loginData.emptyPassword;

    await loginPageFixture.login(
        process.env.LMS_USERNAME,
        data.password,
        process.env.LMS_ROLE
    );
});

When('Admin clicks login in button after entering valid username, role and wrong password', async ({loginPageFixture}) => {
  // Step: When Admin clicks login in button after entering valid username, role and wrong password
  // From: features\login.feature:25:5

  const data = loginData.wrongPassword;

    await loginPageFixture.login(
        process.env.LMS_USERNAME,
        data.password,
        process.env.LMS_ROLE
    );
});

When('Admin has entered a valid username and password without selecting a role', async ({loginPageFixture}) => {
  // Step: When Admin has entered a valid username and password without selecting a role
  // From: features\login.feature:29:5
   const data = loginData.noRoleSelected;

    await loginPageFixture.login(
        process.env.LMS_USERNAME,
        process.env.LMS_PASSWORD,
        data.role
    );
});

When('Admin clicks login in button after selecting an invalid role and entering valid username, password', async ({loginPageFixture}) => {
  // Step: When Admin clicks login in button after selecting an invalid role and entering valid username, password
  // From: features\login.feature:33:5
   const data = loginData.invalidRole;

    await loginPageFixture.login(
        process.env.LMS_USERNAME,
        process.env.LMS_PASSWORD,
        data.role
    );
});

// When('Admin clicks login in button after entering a valid credential through keyboard', async ({loginPageFixture}) => {
//   // Step: When Admin clicks login in button after entering a valid credential through keyboard
//   // From: features\login.feature:37:5
// });

// When('Admin clicks login in button after entering a valid credential through mouse', async ({loginPageFixture}) => {
//   // Step: When Admin clicks login in button after entering a valid credential through mouse
//   // From: features\login.feature:41:5
// });