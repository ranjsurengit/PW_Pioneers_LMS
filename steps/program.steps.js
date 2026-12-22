import { createBdd } from "playwright-bdd";
//import { expect } from '@playwright/test';
import { ProgramPage } from "../pages/ProgramPage.js";
import { test, expect } from "../fixtures/fixtures.js"; //Degi
import { uniqueName } from "../utils/testData.js"; //De
import programData from "../test-data/programData.json" with { type: "json" }; //De

const { Given, When, Then } = createBdd(test); //Degi updated

// Background - Admin Login / Authentication
Given("Admin is logged in to LMS Portal", async ({ page }) => {
  await page.goto("/");

  const programPage = new ProgramPage(page);

  // Login only if login page is displayed
  if (await programPage.username.isVisible().catch(() => false)) {
    console.log("Login page displayed - performing login");

    await programPage.login(process.env.LMS_USERNAME, process.env.LMS_PASSWORD);
  } else {
    console.log("Already authenticated - skipping login");

    await programPage.verifyHomePage();
  }
});

// Verify home page
Given("Admin is on home page after Login", async ({ page }) => {
  const programPage = new ProgramPage(page);
  await programPage.verifyHomePage();
});

// Click Program navigation
When(
  "Admin clicks {string} on the navigation bar",
  async ({ page }, menuName) => {
    const programPage = new ProgramPage(page);
    await programPage.clickProgramMenu();
  },
);

// Verify submenu
Then(
  "Admin should see sub menu in menu bar as {string}",
  async ({ page }, menuName) => {
    const programPage = new ProgramPage(page);
    await programPage.verifySubMenu();
  },
);

// Click Add New Program
When("Admin clicks {string}", async ({ page }, menuName) => {
  const programPage = new ProgramPage(page);
  await programPage.clickAddNewProgram();
});

// Verify Program page
Then("Admin should be navigated to Program page", async ({ page }) => {
  const programPage = new ProgramPage(page);
  await programPage.verifyProgramPage();
});

// TC1: Manage Program heading presence
Then("Admin should see the heading {string}", async ({ page }, heading) => {
  const programPage = new ProgramPage(page);

  await programPage.verifyManageProgramHeading();
});

// TC2: Manage Program heading alignment
Then(
  "Admin should see manage program heading aligned on the left side",
  async ({ page }) => {
    const programPage = new ProgramPage(page);
    await programPage.verifyManageProgramHeadingLeftAlignment();
  },
);

// TC3: Multiple Delete button state
Then(
  "Admin should see a Delete button in left top is disabled",
  async ({ page }) => {
    const programPage = new ProgramPage(page);
    await programPage.verifyDeleteButtonDisabled();
  },
);

// TC4: Search box is displayed
Then("Admin should see Search bar", async ({ page }) => {
  const programPage = new ProgramPage(page);
  await programPage.verifySearchBoxDisplayed();
});

// TC5: Search placeholder presence
Then("Admin should see search... placeholder text", async ({ page }) => {
  const programPage = new ProgramPage(page);
  await programPage.verifySearchPlaceholder();
});

// TC6: Verify data table column headers
Then(
  "Admin should see data table with column header on the Manage Program Page as Program Name, Program Description, Program Status, Edit\\/Delete",
  async ({ page }) => {
    const programPage = new ProgramPage(page);
    await programPage.verifyProgramTableColumnHeaders();
  },
);

// TC7: Checkbox default state - header
Then(
  "Admin should see checkbox default state as unchecked beside Program Name column header",
  async ({ page }) => {
    const programPage = new ProgramPage(page);
    await programPage.verifyHeaderCheckboxUnchecked();
  },
);

// TC8: Checkbox default state - datatable each rows
Then(
  "Admin should see check box default state as unchecked on the left side in all rows against program name",
  async ({ page }) => {
    const programPage = new ProgramPage(page);
    await programPage.verifyProgramRowCheckboxesUnchecked();
  },
);

/*Then('Admin should see the sort arrow icon beside to each column header except Edit and Delete', async ({ page }) => {
  // Step: Then Admin should see the sort arrow icon beside to each column header except Edit and Delete
  // From: features\manageProgramUI.feature:59:5
});

Then('Admin should see the Edit and Delete buttons on each row of the data table', async ({ page }) => {
  // Step: Then Admin should see the Edit and Delete buttons on each row of the data table
  // From: features\manageProgramUI.feature:65:5
});

Then('Admin should see the text as {string} along with Pagination controls below the table', async ({ page }, arg) => {
  // Step: Then Admin should see the text as "Showing x to y of z entries" along with Pagination controls below the table
  // From: features\manageProgramUI.feature:71:5
});

Then('Admin should see the footer as {string} z- Total number of records', async ({ page }, arg) => {
  // Step: Then Admin should see the footer as "In total there are z programs" z- Total number of records
  // From: features\manageProgramUI.feature:80:5
});
*/

//De
Given(
  "Admin navigates to add New program after logged in",
  async ({ addProgramPageFixture }) => {
    await addProgramPageFixture.openAddNewProgram();
  },
);

Given(
  "Admin is on Program details dialog-box",
  async ({ addProgramPageFixture }) => {
    await expect(addProgramPageFixture.programDetailsDialog).toBeVisible();
  },
);

When(
  "Admin enter valid details for mandatory fields and Click on save button",
  async ({ addProgramPageFixture, contextFixture }) => {
    const programName = uniqueName(programData.validProgram.namePrefix);
    await addProgramPageFixture.createProgram(
      programName,
      programData.validProgram.description,
    );
    contextFixture.programName = programName; // SET
  },
);

Then(
  "Admin gets message {string}",
  async ({ addProgramPageFixture }, message) => {
    await expect(addProgramPageFixture.programCreatedMessage).toBeVisible();
  },
);
