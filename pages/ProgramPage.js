import { expect } from "@playwright/test";

export class ProgramPage {
  constructor(page) {
    this.page = page;

    // Login locators
    this.username = page.getByRole("textbox", { name: "User" });
    this.password = page.getByRole("textbox", { name: "Password" });

    this.roleDropdown = page.getByRole("combobox", {
      name: "Select the role Select the role",
    });
    this.adminOption = page.getByRole("option", { name: "Admin" });
    this.loginButton = page.getByRole("button", { name: "Login" });

    // Program navigation locators
    this.programMenu = page.getByRole("button", { name: "Program" });
    this.addNewProgram = page.getByRole("menuitem", {
      name: "Add New Program",
    });

    // Manage Program locators
    this.overlayBackdrop = page.locator(".cdk-overlay-backdrop");
    this.manageProgramHeading = page.getByText("Manage Program", {
      exact: true,
    });

    // TC3: Delete button locator
    this.deleteButton = page.locator("mat-card-title button.p-button-danger");
    //this.deleteButton = page.getByRole('button', { name: 'Delete', exact: true });

    // TC4/TC5: Search box locator
    this.searchBox = page.getByRole("textbox", {
      name: "Search...",
      exact: true,
    });

    // TC6: Data table column header locators
    this.programNameHeader = page.getByRole("columnheader", {
      name: /Program Name/,
    });
    this.programDescriptionHeader = page.getByRole("columnheader", {
      name: /Program Description/,
    });
    this.programStatusHeader = page.getByRole("columnheader", {
      name: /Program Status/,
    });
    this.editDeleteHeader = page.getByRole("columnheader", {
      name: "Edit / Delete",
      exact: true,
    });

    // TC7: Header checkbox locator
    //this.headerCheckbox = page.getByRole('columnheader').first().getByRole('checkbox').first();
    this.headerCheckbox = page.locator('thead input[type="checkbox"]');

    // TC8: All program row checkboxes
    //this.programRowCheckboxes = page.getByRole('rowgroup').nth(1).getByRole('row').locator('input[type="checkbox"]');
    this.rowCheckboxes = page.locator('tbody input[type="checkbox"]');

    //D
    //this.programMenu = page.getByRole("button", { name: "Program" });
    this.programDetailsDialog = page.getByRole("dialog", {
      name: "Program Details",
    });
    //
    this.programNameInput = page.getByRole("textbox", { name: "Name *" });
    this.programDescriptionInput = page.getByRole("textbox", {
      name: "Description",
    });
    this.activeStatusRadio = page.locator(".p-radiobutton-box").first();
    this.programSaveButton = page.getByRole("button", { name: "Save" });
    this.programCreatedMessage = page
      .getByRole("alert")
      .filter({ hasText: "Program Created Successfully" });
    //====
  }

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);

    // Select Admin role
    await expect(this.roleDropdown).toBeVisible({ timeout: 15000 });
    await this.roleDropdown.scrollIntoViewIfNeeded();
    await this.roleDropdown.click();

    await expect(this.adminOption).toBeVisible({ timeout: 10000 });
    await this.adminOption.click();

    await this.loginButton.click();

    await expect(this.programMenu).toBeVisible({ timeout: 15000 });
  }

  async verifyHomePage() {
    await expect(this.programMenu).toBeVisible();
  }

  async clickProgramMenu() {
    await this.programMenu.click();
  }

  async verifySubMenu() {
    await expect(this.addNewProgram).toBeVisible();
  }

  async clickAddNewProgram() {
    await this.addNewProgram.click();
  }

  async verifyProgramPage() {
    await expect(this.page).toHaveURL(/program/i);
  }

  // Verify Manage Program heading
  async verifyManageProgramHeading() {
    await expect(this.manageProgramHeading).toBeVisible();
  }

  // TC2: Verify Manage Program heading alignment
  async verifyManageProgramHeadingLeftAlignment() {
    await expect(this.manageProgramHeading).toBeVisible();
    const alignment = await this.manageProgramHeading.evaluate((element) => {
      return window.getComputedStyle(element).textAlign;
    });
    expect(alignment).toBe("left");
  }

  // TC3: Verify Delete button is disabled
  async verifyDeleteButtonDisabled() {
    await expect(this.deleteButton).toBeVisible({ timeout: 10000 });
    await expect(this.deleteButton).toBeDisabled();
  }

  // TC4: Verify Search box is displayed
  async verifySearchBoxDisplayed() {
    await expect(this.searchBox).toBeVisible({ timeout: 10000 });
  }

  // TC5: Verify Search placeholder
  async verifySearchPlaceholder() {
    await expect(this.searchBox).toBeVisible();
    await expect(this.searchBox).toHaveAttribute("placeholder", "Search...");
  }

  // TC6: Verify data table column headers
  async verifyProgramTableColumnHeaders() {
    await expect(this.programNameHeader).toBeVisible();
    await expect(this.programDescriptionHeader).toBeVisible();
    await expect(this.programStatusHeader).toBeVisible();
    await expect(this.editDeleteHeader).toBeVisible();
  }

  // TC7: Verify header checkbox is unchecked
  async verifyHeaderCheckboxUnchecked() {
    await expect(this.headerCheckbox).toBeAttached();

    await expect(this.headerCheckbox).not.toBeChecked();
  }

  // TC8: Verify all row checkboxes are unchecked
  async verifyProgramRowCheckboxesUnchecked() {
    const rows = this.page.locator('[role="row"]').filter({
      has: this.page.locator('[role="gridcell"]'),
    });

    const rowCount = await rows.count();

    for (let i = 0; i < rowCount; i++) {
      const checkbox = rows.nth(i).getByRole("checkbox");

      await expect(checkbox).toBeVisible();
      await expect(checkbox).not.toBeChecked();
    }
  }

  //D
  async openAddNewProgram() {
    await this.page.goto("/");
    await this.programMenu.click();
    await this.addNewProgram.click();
  }

  async createProgram(name, description) {
    await this.programNameInput.fill(name);
    await this.programDescriptionInput.fill(description);
    await this.activeStatusRadio.click();
    await this.programSaveButton.click();
  }
  //====
}
