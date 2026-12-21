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
