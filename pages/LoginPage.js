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

        this.errMsgUserName=page.getByRole('alert', {name: ' Please enter your user name ', exact:true});
        this.errMsgPassWord=page.getByRole('alert', {name: ' Please enter your password ', exact:true});
        this.errMsgRole=page.getByRole('alert', {name: ' Please select your Role ', exact:true});
        this.errMsgInvalidCred=page.getByRole('alert', {name: ' Invalid username and password Please try again ', exact:true});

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

async selectRole(role) {
    await this.role.click();

    await this.page.getByRole('option', {
        name: role,
        exact: true
    }).click();
}

async clickLogin() 
{
await this.loginButton.click();
}

async login(username, password, role) 
{
await this.enterUserName(username);
await this.enterPassword(password);
await this.selectRole(role);
await this.clickLogin();
}


    async invalidURL()
    {

    }

    async brokenLink()
    {

    }

    async validLogin()
    {

    }

    async verifySuccessfulLogin()
    {
        
    }

    async verifyTitle()
    {

    }

    async verifyLogo()
    {

    }

    async verifyCompanyName()
    {

    }

    async verifyInstructionMsg()
    {

    }

    async verifyInputFieldDisplay()
    {

    }

    async verifyRoleDropdownDispla()
    {

    }

    async verifyUserTextPresence()
    {

    }

    async verifyPasswordTextPresence()
    {

    }

    async verifyUserAsterisk()
    {

    }

    async verifyPasswordAsterisk()
    {

    }

    async verifyDropdownPlaceholder()
    {

    }

    async verifyDropdownOptions()
    {

    }

    async verifyLoginFormAlignment()
    {

    }

    async verifyInputFieldLabelAlignment()
    {

    }

    async verifyLoginButtonDisplay()
    {

    }

    async verifyUserPlaceholderColor()
    {

    }

    async verifyPasswordPlaceholderColor()
    {

    }


}