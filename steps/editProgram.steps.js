import editProgramData from '../test-data/editProgramData.json' with { type: 'json' };
import { createBdd } from 'playwright-bdd';
import { test } from '../fixtures/fixtures.js';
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

  await programPageFixture.searchProgram(
    editProgramData.editProgramName.programNameToSearch
  );

  await programPageFixture.clickEditProgram(
    editProgramData.editProgramName.programNameToSearch
  );
});

Then('Admin should see Program Details dialog', async ({programPageFixture}) => {
  // Step: Then Admin should see Program Details dialog
  // From: features\editProgram.feature:10:5
  await programPageFixture.verifyProgramDetailsDialogDisplay();
});

Given('Admin is on Program details dialog box', async ({programPageFixture}) => {

  const scenarioTitle = test.info().title;

  let scenarioData;

  if (scenarioTitle.includes('Edit Program Name')) {
    scenarioData = editProgramData.editProgramName;
  }
  else if (scenarioTitle.includes('Edit Description')) {
    scenarioData = editProgramData.editProgramDescription;
  }
  else if (scenarioTitle.includes('Edit Status')) {
    scenarioData = editProgramData.editProgramStatus;
  }

  if (!scenarioData) {
    throw new Error(`No test data found for scenario: ${scenarioTitle}`);
  }

  await programPageFixture.searchProgram(scenarioData.programNameToSearch);

  await programPageFixture.clickEditProgram(scenarioData.programNameToSearch);

  await programPageFixture.verifyProgramDetailsDialogDisplay();


});

When('Admin clicks save button after editing the program name', async ({programPageFixture}) => {

  await programPageFixture.editProgramName(
    editProgramData.editProgramName.newProgramName
  );
});

Then('Admin should see {string} message', async ({programPageFixture}, message) => {
   // console.log('Toast verification step reached');
    console.log('Expected message:', message);

    await programPageFixture.verifyProgramUpdateMessage(message);
});

When('Admin clicks save button after editing the description', async ({ programPageFixture }) => {

    await programPageFixture.editProgramDescription(
        editProgramData.editProgramDescription.newProgramDescription
    );
});

When('Admin clicks save button after changing the status of the program', async ({ programPageFixture }) => {

    await programPageFixture.editProgramStatus(
        editProgramData.editProgramStatus.newProgramStatus
    );

});

When('Admin searches with newly updated {string}', async ({ programPageFixture }, programName) => {
    await programPageFixture.searchProgram(
        editProgramData.verifyEditedProgramDetails.programNameToSearch
    );
});

Then('Admin verifies that the details are correctly updated', async ({ programPageFixture }) => {
    await programPageFixture.verifyProgramName(
        editProgramData.verifyEditedProgramDetails.expectedProgramName
    );
});