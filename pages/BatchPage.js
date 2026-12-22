import { expect } from "@playwright/test";

export class BatchPage {
  constructor(page) {
    this.page = page;

    this.manageBatchHeading = page.getByText("Manage Batch", { exact: true });

    this.deleteAllButton = page.locator("mat-card-title").getByRole("button");
    this.paginator = page.locator(".p-paginator");
    this.tableRows = page.locator("tbody.p-datatable-tbody > tr");
    this.rowEditIcons = this.tableRows.locator('button[icon="pi pi-pencil"]');
    this.rowDeleteIcons = this.tableRows.locator('button[icon="pi pi-trash"]');
    this.rowCheckboxes = this.tableRows.locator(".p-checkbox");
    this.tableHeaders = page.locator("thead th");
    this.headerCheckbox = page.locator("thead p-tableheadercheckbox");
    this.batchDetailsDialog = page.getByRole("dialog", {
      name: "Batch Details",
    });
    this.editBatchNameField = this.batchDetailsDialog.locator(
      "#batchName:not([hidden])",
    );
    this.batchMenu = page.getByRole("button", { name: "Batch" });
    this.addNewBatchItem = page.getByRole("menuitem", {
      name: "Add New Batch",
    });
    this.programDropdown = page.locator(".p-autocomplete-dropdown");
    this.batchNameSuffix = page.getByRole("textbox", { name: "Batch Name *" });
    this.batchDescriptionInput = page.getByRole("textbox", {
      name: "Description",
    });
    this.batchActiveRadio = page.locator(".p-radiobutton-box").first();
    this.noOfClassesInput = page.getByRole("spinbutton", {
      name: "Number of Classes *",
    });
    this.batchSaveButton = page.getByRole("button", { name: "Save" });
    this.batchCreatedMessage = page.getByText("Batch Created Successfully");
    this.batchNamePrefix = page.locator("#batchProg");
    this.suffixError = page.getByText("This field accept only");
    this.closeIcon = this.batchDetailsDialog.locator(".p-dialog-header-close");
    this.cancelButton = this.batchDetailsDialog.getByRole("button", {
      name: "Cancel",
    });
    this.searchBox = page.getByRole("textbox", { name: "Search..." });
    this.confirmDialog = page.locator(".p-confirm-dialog");
    this.confirmYesButton = this.confirmDialog.locator(
      ".p-confirm-dialog-accept",
    );
  }

  sortIconFor(headerName) {
    return this.page
      .locator("thead th", { hasText: headerName })
      .locator(".p-sortable-column-icon");
  }

  async expectOnePerRow(locator) {
    await expect(this.tableRows.first()).toBeVisible();
    const rowCount = await this.tableRows.count();
    await expect(locator).toHaveCount(rowCount);
  }
  async openAddNewBatch() {
    await this.page.goto("/");
    await this.batchMenu.click();
    await this.addNewBatchItem.click();
  }

  async selectProgram(programName) {
    await this.programDropdown.click();
    await this.page
      .getByRole("option", { name: programName, exact: true })
      .click();
  }

  async fillBatchForm(programName, batch) {
    await this.selectProgram(programName);
    await this.batchNameSuffix.fill(batch.suffix);
    await this.batchDescriptionInput.fill(batch.description);
    await this.batchActiveRadio.click();
    await this.noOfClassesInput.fill(batch.noOfClasses);
  }

  async createBatch(programName, batch) {
    await this.fillBatchForm(programName, batch);
    await this.batchSaveButton.click();
  }

  batchNameFor(programName, suffix) {
    return `${programName}_${suffix}`;
  }

  async goToManageBatch() {
    await this.page.goto("/");
    await this.batchMenu.click();
    await this.page.keyboard.press("Escape"); // close the dropdown so it doesn't block clicks
  }

  async openEditBatch(batchName) {
    await this.searchBox.fill(batchName);
    await this.rowEditIcons.first().click();
  }

  async openDeleteBatch(batchName) {
    await this.searchBox.fill(batchName);
    await this.rowDeleteIcons.first().click();
  }
}
