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

        //this.errMsgUserName=page.getByRole('alert', {name: ' Please enter your user name ', exact:true});
        this.errMsgUserName = page.getByText(
    'Please enter your user name',
    { exact: true }
);
        //this.errMsgPassWord=page.getByRole('alert', {name: ' Please enter your password ', exact:true});
        this.errMsgPassWord=page.getByText('Please enter your password');
        this.errMsgRole=page.getByText('Please select your Role');
        //getByRole('alert', {name: ' Please select your Role ', exact:true});
        this.errMsgInvalidCred=page.getByText('Invalid username and password');
        //getByRole('alert', {name: ' Invalid username and password Please try again ', exact:true});
        this.errMsgIncorrectRole=page.getByText('Please select correct role');

        this.instructionMsg=this.loginMessage = page.getByText('Please login to LMS application', {exact: true});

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
   /* async verifyInvalidCredErrMsg()
    {
        await expect(this.errMsgInvalidCred).toBeVisible();
    }

    async verifyEmptyUsernameErrMsg()
    {
        await expect(this.errMsgUserName).toBeVisible();
    }

    async verifyEmptyPasswordErrMsg()
    {
        await expect(this.errMsgPassWord).toBeVisible();
    }

    async verifyEmptyRoleErrMsg()
    {
        await expect(this.errMsgRole).toBeVisible();
    }

    async verifyIncorrectRoleErrMsg()
    {
        await expect(this.errMsgIncorrectRole).toBeVisible();
    }
*/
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
        await expect(this.instructionMsg).toBeVisible();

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