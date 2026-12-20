import { expect } from '@playwright/test';

export class ProgramPage {
  constructor(page) {
    this.page = page;

    // Login locators
    this.username = page.getByRole('textbox', { name: 'User' });
    this.password = page.getByRole('textbox', { name: 'Password' });

    this.roleDropdown = page.getByRole('combobox', {
      name: 'Select the role Select the role'
    });

    this.adminOption = page.getByText('Admin', { exact: true });
    this.adminOption = page.getByRole('option', {
    name: 'Admin'
});

    this.loginButton = page.getByRole('button', {
      name: 'Login'
    });

    // Program navigation locators
    this.programMenu = page.getByRole('button', {
      name: 'Program'
    });

    this.addNewProgram = page.getByRole('menuitem', {
      name: 'Add New Program'
    });

    // Manage Program locators
    this.programMenu = page.getByRole('button', {
  name: 'Program'
});
    this.overlayBackdrop = page.locator('.cdk-overlay-backdrop');

    this.manageProgramHeading = page.getByText('Manage Program', {
      exact: true
    });
}

  async login(username, password) {
    await this.username.fill(username);
    await this.password.fill(password);
 // Select Admin role
    await expect(this.roleDropdown).toBeVisible({
        timeout: 15000
    });

    await this.roleDropdown.scrollIntoViewIfNeeded();

    await this.roleDropdown.click();

    await expect(this.adminOption).toBeVisible({
        timeout: 10000
    });

    await this.adminOption.click();

    await this.loginButton.click();

    await expect(this.programMenu).toBeVisible({
      timeout: 15000
    });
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
    async verifyManageProgramHeadingCenterAlignment() {
    await expect(this.manageProgramHeading).toBeVisible();
    const alignment = await this.manageProgramHeading.evaluate(element => {
    return window.getComputedStyle(element).textAlign;
  });
  expect(alignment).toBe('center');
}
}