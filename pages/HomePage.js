import { expect } from '@playwright/test';
export class HomePage 
{
    constructor(page)
    {
        this.page = page;
        this.programButton=page.getByRole('button', { name: 'Program' });
    }

    getWelcomeMessage(email) 
    {
        return this.page.getByText(`Welcome ${email}`,{ exact: true });
    }

    async navigateToProgram() {

    await this.programButton.click();

    // Wait for the submenu to open
    const overlay = this.page.locator(
        '.cdk-overlay-backdrop-showing'
    );

    await expect(overlay).toBeVisible();

    // Close the submenu
    await this.page.keyboard.press('Escape');

    // Verify the overlay is closed
    await expect(overlay).toHaveCount(0);

    // Verify Manage Program page is accessible
    await expect(
        this.page.getByText('Manage Program', { exact: true })
    ).toBeVisible();
}

    async verifyHomePageDisplay() {
    console.log('Current URL:', this.page.url());

    await this.page.screenshot({
        path: 'homepage-verification.png'
    });
}
}
