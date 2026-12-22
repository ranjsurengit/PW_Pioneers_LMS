import { createBdd } from "playwright-bdd";
import { test, expect } from "../fixtures/fixtures.js";
import batchData from "../test-data/batchData.json" with { type: "json" };

const { Given, When, Then } = createBdd(test);

Then(
  "Admin should be in the Manage Batch Page",
  async ({ batchPageFixture }) => {
    await expect(batchPageFixture.manageBatchHeading).toBeVisible();
  },
);

Then(
  "Admin should see sub-menu in menu bar as {string}",
  async ({ page }, subMenu) => {
    await expect(page.getByRole("menuitem", { name: subMenu })).toBeVisible();
  },
);

Then(
  "Admin should see the {string} Heading",
  async ({ batchPageFixture }, heading) => {
    await expect(batchPageFixture.manageBatchHeading).toHaveText(heading);
  },
);

Then(
  "Admin should see the disabled {string} under the header",
  async ({ batchPageFixture }, iconName) => {
    await expect(batchPageFixture.deleteAllButton).toBeVisible();
    await expect(batchPageFixture.deleteAllButton).toBeDisabled();
  },
);

Then(
  "Admin should see the pagination controls under the data table",
  async ({ batchPageFixture }) => {
    await expect(batchPageFixture.paginator).toBeVisible();
  },
);

Then(
  "Admin should see the edit icon in each row",
  async ({ batchPageFixture }) => {
    await batchPageFixture.expectOnePerRow(batchPageFixture.rowEditIcons);
  },
);

Then(
  "Admin should see the delete icon in each row",
  async ({ batchPageFixture }) => {
    await batchPageFixture.expectOnePerRow(batchPageFixture.rowDeleteIcons);
  },
);

Then(
  "Admin should see the checkbox in each row",
  async ({ batchPageFixture }) => {
    await batchPageFixture.expectOnePerRow(batchPageFixture.rowCheckboxes);
  },
);

Then(
  /^Admin should see the datatable headers Batch name, Batch Description,Batch Status, No Of classes, Program Name, Edit\/Delete$/,
  async ({ batchPageFixture }) => {
    await expect(batchPageFixture.tableHeaders).toContainText(
      batchData.tableHeaders,
    );
  },
);

Then(
  "Admin should see the checkbox in the datatable header row",
  async ({ batchPageFixture }) => {
    await expect(batchPageFixture.headerCheckbox).toBeVisible();
  },
);

Then(
  "Admin should see the sort icon next to all Datatable headers",
  async ({ batchPageFixture }) => {
    for (const header of batchData.sortableHeaders) {
      await expect(batchPageFixture.sortIconFor(header)).toBeVisible();
    }
  },
);

Given(
  "Admin navigates to Add new batch dialog box after logged in",
  async ({ batchPageFixture }) => {
    await batchPageFixture.openAddNewBatch();
  },
);

Given(
  "Admin is on Batch Details dialog box",
  async ({ batchPageFixture, contextFixture, $tags }) => {
    if ($tags.includes("@batchEdit")) {
      await batchPageFixture.openEditBatch(contextFixture.batchName); // GET
    }
    await expect(batchPageFixture.batchDetailsDialog).toBeVisible();
  },
);

When(
  "Admin enters the data only to the mandatory fields and clicks save button",
  async ({ batchPageFixture, contextFixture }) => {
    const batch = batchData.validBatch;
    await batchPageFixture.createBatch(contextFixture.programName, batch); // GET program
    //contextFixture.batchName = contextFixture.programName + batch.suffix; // SET batch
    contextFixture.batchName = batchPageFixture.batchNameFor(
      contextFixture.programName,
      batch.suffix,
    );
    console.log("Created batch:", contextFixture.batchName);
  },
);

Then("Admin should get a successful message", async ({ batchPageFixture }) => {
  await expect(batchPageFixture.batchCreatedMessage).toBeVisible();
});

When(
  "Admin selects program name present in the dropdown",
  async ({ batchPageFixture, contextFixture }) => {
    await batchPageFixture.selectProgram(contextFixture.programName); // GET
  },
);

Then(
  "Admin should see selected program name in the batch name prefix box",
  async ({ batchPageFixture, contextFixture }) => {
    await expect(batchPageFixture.batchNamePrefix).toHaveValue(
      contextFixture.programName,
    ); // GET
  },
);

When(
  "Admin enters alphabets in batch name suffix box",
  async ({ batchPageFixture, contextFixture }) => {
    await batchPageFixture.selectProgram(contextFixture.programName); // GET
    await batchPageFixture.batchNameSuffix.fill(batchData.invalid.alphabets);
    await batchPageFixture.batchNameSuffix.press("Tab");
  },
);

Then(
  "Admin should get error message below the text box of respective field",
  async ({ batchPageFixture }) => {
    await expect(batchPageFixture.suffixError).toHaveText(
      batchData.invalid.suffixError,
    );
  },
);

When("Admin clicks on the close icon", async ({ batchPageFixture }) => {
  await batchPageFixture.closeIcon.click();
});

Then("batch details pop up closes", async ({ batchPageFixture }) => {
  await expect(batchPageFixture.batchDetailsDialog).toBeHidden();
});

When(
  "Admin enters alphabets in batch name prefix box",
  async ({ page, batchPageFixture }) => {
    await batchPageFixture.batchNamePrefix.click({ force: true });
    await page.keyboard.type(batchData.invalid.alphabets);
  },
);

Then("Admin should see empty text box", async ({ batchPageFixture }) => {
  await expect(batchPageFixture.batchNamePrefix).toHaveValue("");
  await expect(batchPageFixture.batchNamePrefix).not.toBeEditable();
});

When(
  "Admin leaves blank one of the mandatory fields",
  async ({ batchPageFixture, contextFixture }) => {
    await batchPageFixture.createBatch(
      contextFixture.programName,
      batchData.blankClasses,
    ); // GET
  },
);

Then(
  "Admin should get a error message on the respective mandatory field",
  async ({ page }) => {
    await expect(page.getByText(batchData.blankClasses.error)).toBeVisible();
  },
);

When(
  "Admin enters the valid data to all the mandatory fields and click cancel button",
  async ({ batchPageFixture, contextFixture }) => {
    await batchPageFixture.fillBatchForm(
      contextFixture.programName,
      batchData.cancelBatch,
    ); // GET
    await batchPageFixture.cancelButton.click();
  },
);

Then(
  "Admin should see the batch details popup closes without creating any batch",
  async ({ page, batchPageFixture, contextFixture }) => {
    await expect(batchPageFixture.batchDetailsDialog).toBeHidden();
    //const batchName = contextFixture.programName + batchData.cancelBatch.suffix; // GET
    const batchName = batchPageFixture.batchNameFor(
      contextFixture.programName,
      batchData.cancelBatch.suffix,
    );
    await expect(
      page.getByRole("gridcell", { name: batchName, exact: true }),
    ).toHaveCount(0);
  },
);

Given(
  "Admin navigates to Manage batch page after logged in",
  async ({ batchPageFixture }) => {
    await batchPageFixture.goToManageBatch();
  },
);

When(
  "Admin clicks save button after updating with valid data",
  async ({ batchPageFixture }) => {
    await batchPageFixture.batchDescriptionInput.fill(
      batchData.editBatch.description,
    );
    await batchPageFixture.noOfClassesInput.fill(
      batchData.editBatch.noOfClasses,
    );
    await batchPageFixture.batchSaveButton.click();
  },
);

Then(
  "Admin should get a successful message for editing the batch",
  async ({ page }) => {
    await expect(
      page.getByText(batchData.editBatch.successMessage),
    ).toBeVisible();
  },
);

Given(
  "Admin is on the batch confirm popup page",
  async ({ batchPageFixture, contextFixture }) => {
    await batchPageFixture.openDeleteBatch(contextFixture.batchName); // GET
    await expect(batchPageFixture.confirmDialog).toBeVisible();
  },
);

When(
  "Admin clicks yes button after clicking delete icon",
  async ({ batchPageFixture }) => {
    await batchPageFixture.confirmYesButton.click();
  },
);

Then(
  "Admin should see the successful message and the batch should be deleted",
  async ({ page, batchPageFixture, contextFixture }) => {
    await expect(
      page.getByText(batchData.deleteBatch.successMessage),
    ).toBeVisible();

    await batchPageFixture.searchBox.fill(contextFixture.batchName); // GET
    await expect(
      page.getByRole("gridcell", {
        name: contextFixture.batchName,
        exact: true,
      }),
    ).toHaveCount(0);
  },
);

Given("Admin is on the Batch page", async ({ batchPageFixture }) => {
  await expect(batchPageFixture.manageBatchHeading).toBeVisible();
});

When(
  "Admin clicks the edit icon",
  async ({ batchPageFixture, contextFixture }) => {
    await batchPageFixture.openEditBatch(contextFixture.batchName); // GET
  },
);

Then(
  "Admin should see the Batch details dialog box",
  async ({ batchPageFixture }) => {
    await expect(batchPageFixture.batchDetailsDialog).toBeVisible();
  },
);

Then(
  "Admin should see batch name value field is disabled for editing",
  async ({ batchPageFixture, contextFixture }) => {
    await expect(batchPageFixture.editBatchNameField).toBeDisabled();
    await expect(batchPageFixture.editBatchNameField).toHaveValue(
      contextFixture.batchName,
    ); // GET
  },
);

When(
  "Admin Updates any fields with invalid data and click save button",
  async ({ batchPageFixture }) => {
    await batchPageFixture.noOfClassesInput.fill(
      batchData.invalidEdit.noOfClasses,
    );
    await batchPageFixture.batchSaveButton.click();
  },
);

Then(
  "Admin should get a error message under the respective field",
  async ({ page }) => {
    await expect(page.getByText(batchData.invalidEdit.error)).toBeVisible();
  },
);

When(
  "Admin clicks cancel button after updating with valid data",
  async ({ batchPageFixture }) => {
    await batchPageFixture.batchDescriptionInput.fill(
      batchData.cancelEdit.description,
    );
    await batchPageFixture.cancelButton.click();
  },
);

Then(
  "Admin should see the batch details popup closes without editing the batch",
  async ({ batchPageFixture }) => {
    await expect(batchPageFixture.batchDetailsDialog).toBeHidden();
    await expect(batchPageFixture.tableRows.first()).not.toContainText(
      batchData.cancelEdit.description,
    );
  },
);
