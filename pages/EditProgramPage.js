import { expect } from '@playwright/test';

export class EditProgramPage
{
    constructor(page)
    {
        this.page=page;
        this.manageProgramTitle = page.getByText('Manage Program', { exact: true });
        this.programDetailsDialog = page.getByRole('dialog', {name: 'Program Details'});
        this.programName = page.locator('#programName');
        this.saveProgramButton = page.locator('#saveProgram');
        this.searchProgramInput = page.locator('#filterGlobal');
        this.programDescription = page.locator('#programDescription');
        this.activeStatus = page.locator('p-radiobutton[ng-reflect-value="Active"] .p-radiobutton-box');

        this.inactiveStatus = page.locator('p-radiobutton[ng-reflect-value="Inactive"] .p-radiobutton-box');

    }

    async verifyManageProgramTitleDisplay()
    {
        await expect(this.manageProgramTitle).toBeVisible();
    }

    async clickEditProgram(programName) {

    const programRow = this.page.locator('tbody.p-datatable-tbody > tr')
        .filter({ hasText: programName });

    const editButton = programRow.locator('button#editProgram');

    await expect(programRow).toBeVisible();
    await expect(editButton).toBeVisible();

    await editButton.click();
}

     async verifyProgramDetailsDialogDisplay() {
    await expect(this.programDetailsDialog).toBeVisible();
}

    async editProgramName(newName) 
    {
    await this.programName.fill(newName);
    await this.saveProgramButton.click();
    }

    async searchProgram(programName) {
    await this.searchProgramInput.fill(programName);
}

async verifyProgramUpdateMessage(message) {

    const successMessage = this.page.locator('.p-toast-message-text');

    const messagePattern = new RegExp(
        message.trim().split(/\s+/).join('\\s*')
    );

    await expect(successMessage).toContainText(messagePattern);
}

async editProgramDescription(newDescription) {

    // Capture existing description
    const oldDescription = await this.programDescription.inputValue();
    console.log('Description before editing:', oldDescription);

    // Enter new description
    await this.programDescription.fill(newDescription);

    // Verify what was entered
    const enteredDescription = await this.programDescription.inputValue();
    console.log('Description entered:', enteredDescription);

    // Save changes
    await this.saveProgramButton.click();

console.log('Save button clicked');

await expect(this.programDetailsDialog).toBeHidden();

console.log('Program Details dialog closed successfully');
}
async editProgramStatus(newStatus) {

    if (newStatus === 'Active') {
        await this.activeStatus.click();
    }
    else if (newStatus === 'Inactive') {
        await this.inactiveStatus.click();
    }
    else {
        throw new Error(`Invalid program status: ${newStatus}`);
    }

    await this.saveProgramButton.click();
}

async verifyProgramName(expectedProgramName) {

    const programNameCell = this.page.locator('table tbody tr td:nth-child(2)')
        .filter({ hasText: expectedProgramName });

    // Verify that the updated Program Name is displayed
    await expect(programNameCell).toHaveCount(1);

    // Verify the exact Program Name
    await expect(programNameCell).toHaveText(expectedProgramName);
}

}