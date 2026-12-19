import { expect } from '@playwright/test';

export class ProgramPage
{
    constructor(page)
    {
        this.page=page;
        this.manageProgramTitle = page.getByText('Manage Program', { exact: true });
        this.firstProgramRow = page.locator('tbody.p-datatable-tbody > tr').first();
        this.editFirstProgram = this.firstProgramRow.locator('button#editProgram');
        this.programDetailsDialog = page.getByRole('dialog', {name: 'Program Details'});

    }

    async verifyManageProgramTitleDisplay()
    {
        await expect(this.manageProgramTitle).toBeVisible();
    }

    async clickEditProgram() {

    await expect(this.firstProgramRow).toBeVisible();
    await expect(this.editFirstProgram).toBeVisible();

    await this.editFirstProgram.click();
}

     async verifyProgramDetailsDialogDisplay() {
    await expect(this.programDetailsDialog).toBeVisible();
}
}