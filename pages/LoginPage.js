import {test, expect} from '@playwright/test';

export class LoginPage
{
    constructor(page)
    {
        this.page=page;
        this.userName=page.locator("#username");
        this.passWord=page.locator("#password");
        this.role=page.getByRole("combobox");
        this.loginButton=page.locator("#login");
        this.errMsgUserName = page.getByText('Please enter your user name',{ exact: true });
        this.errMsgPassWord=page.getByText('Please enter your password');
        this.errMsgRole=page.getByText('Please select your Role');
        this.errMsgInvalidCred=page.getByText('Invalid username and password');
        this.errMsgIncorrectRole=page.getByText('Please select correct role');
        this.instructionMsg=this.loginMessage = page.getByText('Please login to LMS application', {exact: true});

        // UI Verification Locators
this.appTitle = page.getByText('LMS - Learning Management System', { exact: true });

this.inputFields = page.locator('#username, #password');

this.rolePlaceholder = page.getByRole('option', {
    name: /select the role/i
});

    this.applicationImage = page.locator('img.images');
    // Username field UI locators
this.userNameLabel = page.locator('label[for="username"]');
this.userNameAsterisk = this.userNameLabel.locator('.mat-placeholder-required');
// Password field UI locators
this.passWordLabel = page.locator('label[for="password"]');
this.passWordAsterisk = this.passWordLabel.locator('.mat-placeholder-required');
this.rolePlaceholder = page.locator('.mat-select-placeholder');
    }


    async launchURL() 
    {
    await this.page.goto(process.env.LMS_BASE_URL);
    }

    async enterUserName(username) 
    {
    await this.userName.fill(username);
    }

    async enterPassword(password) 
    {
    await this.passWord.fill(password);
    }

    async selectRole(role) 
    {
        await this.role.click();

        await this.page.getByRole('option', {name: role,exact: true}).click();

    }


    async clickLogin() 

    {

        await this.loginButton.click();

    }



    async login(username, password, role) 

    {

        await this.enterUserName(username);

        await this.enterPassword(password);
        if(role)
        {
            await this.selectRole(role);
        }

        await this.clickLogin();

    }


    async verifyErrorMessage(expectedMessage) 
    {

    switch (expectedMessage) 
    {
        case 'Please enter your user name':
            await expect(this.errMsgUserName).toBeVisible();
            await expect(this.errMsgUserName).toHaveText(expectedMessage);
            break;

        case 'Please enter your password':
            await expect(this.errMsgPassWord).toBeVisible();
            await expect(this.errMsgPassWord).toHaveText(expectedMessage);
            break;

        case 'Please select your role':
            await expect(this.errMsgRole).toBeVisible();
            await expect(this.errMsgRole).toHaveText(expectedMessage);
            break;

        case 'Invalid username and password Please try again':
            await expect(this.errMsgInvalidCred).toBeVisible();
            await expect(this.errMsgInvalidCred).toHaveText(expectedMessage);
            break;

        case 'Please select correct role':
            await expect(this.errMsgIncorrectRole).toBeVisible();
            await expect(this.errMsgIncorrectRole).toHaveText(expectedMessage);
            break;

        default:
            throw new Error(`Unexpected error message: ${expectedMessage}`);
    }
    }

    async verifyInstructionMsg()
    {
        await expect(this.instructionMsg).toBeVisible();

    }

    async verifyAppTitle() {
    await expect(this.appTitle).toBeVisible();
}

async verifyTwoInputFields() {
    await expect(this.inputFields).toHaveCount(2);
}

async verifyRoleDropdown() {
    await expect(this.role).toBeVisible();
}

async verifyRolePlaceholder() {
    await expect(this.rolePlaceholder).toBeVisible();
}

async verifyLoginButton() {
    await expect(this.loginButton).toBeVisible();
}

async verifyApplicationImage() {
    await expect(this.applicationImage).toBeVisible();
    await expect(this.applicationImage).toHaveAttribute(
        'src',
        'assets/img/LMS-logo.jpg'
    );
}

async verifyUserNameLabel() {
    await expect(this.userNameLabel).toBeVisible();
    await expect(this.userNameLabel).toContainText('User');
}

async verifyUserNameAsterisk() {
    await expect(this.userNameAsterisk).toBeVisible();
    await expect(this.userNameAsterisk).toContainText('*');
}

async verifyPasswordLabel() {
    await expect(this.passWordLabel).toBeVisible();
    await expect(this.passWordLabel).toContainText('Password');
}

async verifyPasswordAsterisk() {
    await expect(this.passWordAsterisk).toBeVisible();
    await expect(this.passWordAsterisk).toContainText('*');
}

async verifyRoleDropdown() {
    await expect(this.role).toBeVisible();
    await expect(this.role).toHaveCount(1);
}

async verifyRolePlaceholder() {
    await expect(this.rolePlaceholder).toBeVisible();
    await expect(this.rolePlaceholder).toHaveText('Select the role');
}

async verifyLoginButton() {
    await expect(this.loginButton).toBeVisible();
    await expect(this.loginButton).toHaveText('Login');
    await expect(this.loginButton).toBeEnabled();
}

async verifyLoginPage() {
    await expect(this.applicationImage).toBeVisible();
    await expect(this.instructionMsg).toBeVisible();
    await expect(this.userName).toBeVisible();
    await expect(this.passWord).toBeVisible();
    await expect(this.role).toBeVisible();
    await expect(this.loginButton).toBeVisible();
}

async verifyInstructionText(expectedText) {
    await expect(this.instructionMsg).toBeVisible();
    await expect(this.instructionMsg).toHaveText(expectedText);
}



}