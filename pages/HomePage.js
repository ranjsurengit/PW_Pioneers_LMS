import {expect} from '@playwright/test';

export class HomePage {
  constructor(page) 
  {
    this.page = page;
    
    this.homePgNavBar = page.locator('mat-toolbar');
    this.homePgAppTitle = this.homePgNavBar.getByText('LMS - Learning Management System', { exact: true });
    this.homePghomeBtn = this.homePgNavBar.locator('#dashboard');
    this.homePgProgramBtn = this.homePgNavBar.locator('#program');
    this.homePgBatchBtn = this.homePgNavBar.getByRole('button', { name: 'Batch' });
    this.homePgLogoutBtn = this.homePgNavBar.locator('#logout');

    //Ranjana's code
    this.programButton=page.getByRole('button', { name: 'Program' });
    this.logoutButton = page.locator('#logout');
    /*this.homePgAppTitle = page.getByText('LMS - Learning Management');
    this.homePghomeBtn = page.getByRole('button', { name: 'Home' });
    this.homePgProgramBtn = page.getByRole('button', { name: 'Program' });
    this.homePgBatchBtn = page.getByRole('button', { name: 'Batch' });
    this.homePgLogoutBtn = page.getByRole('button', { name: 'Logout' });*/

    this.homePgWlcmMsg =  page.getByText('Welcome sdet.test@gmail.com');
    this.homePgRoleLbl = page.getByText('ADMIN');
    this.homePgBarChrt = page.locator('mat-card-content canvas');
    this.homePgUserCntCrdLbl =  page.getByText('User');
    this.homePgUserCntCrdCnt = page.locator('div.value').filter({ has: page.locator('.bottom', { hasText: /^User$/ }) }).locator('.top');
    //this.homePgUserCntCrdCnt = page.locator('div.value[routerlink="/user"] .top');
    this.homePgPrgmCntCrdLbl = page.getByText('Programs');
    this.homePgPrgmCntCrdCnt = page.locator('div.value').filter({ has: page.locator('.bottom', { hasText: /^Programs$/ }) }).locator('.top');
    this.homePgStaffCntCrdLbl = page.getByText('Staff', { exact: true });
    this.homePgStaffCntCrdCnt = page.locator('div.value').filter({ has: page.locator('.bottom', { hasText: /^Staff$/ }) }).locator('.top');
    this.homePgBatchCntCrdLbl = page.getByText('Batches');
    this.homePgBatchCntCrdCnt = page.locator('div.value').filter({ has: page.locator('.bottom', { hasText: /^Batches$/ }) }).locator('.top');
    this.homePgStaffDataTbl = page.getByRole('grid');
    this.homePgStaffTblNumClmHdr = page.getByRole('columnheader', { name: '#' });
    this.homePgStaffTblFNameClmHdr = page.getByRole('columnheader', { name: 'First Name' });
    this.homePgStaffTblLNameClmHdr = page.getByRole('columnheader', { name: 'Last Name' });
    this.homePgStaffTblPhnClmHdr = page.getByRole('columnheader', { name: 'Phone' });
  }

  getWelcomeMessage(email) 
  {
    return this.page.getByText(`Welcome ${email}`,{ exact: true });
  }

  async verifyAppTitle()
  {
    await expect(this.homePgAppTitle).toBeVisible({timeout: 10000}); 
  }

  async verifyAppTitleAlignment()
  {
    const navBox = await this.homePgNavBar.boundingBox();
    const appTitle = await this.homePgAppTitle.boundingBox();

    expect(navBox).not.toBeNull();
    expect(appTitle).not.toBeNull();

    // Verify title is near the left edge of navbar
    expect(appTitle.x - navBox.x).toBeLessThanOrEqual(30);

    // Verify title is vertically centered within navbar
    const titleCenterY = appTitle.y + appTitle.height / 2;
    const navCenterY = navBox.y + navBox.height / 2;

    expect(Math.abs(titleCenterY - navCenterY)).toBeLessThanOrEqual(5);
  }

  async verifyAppTitleTxtSpelling()
  {
    const extTitle = (await this.homePgAppTitle.textContent())?.trim();
    expect(extTitle).toBe('LMS - Learning Management System');
  }
    
  async verifyNavBarElementsName()
  {
    await expect(this.homePghomeBtn).toHaveText('Home');
    await expect(this.homePgProgramBtn).toHaveText('Program');
    await expect(this.homePgBatchBtn).toHaveText('Batch');
    await expect(this.homePgLogoutBtn).toHaveText('Logout');
  }

  async verifyNavBarElementsAlignment()
  {
    const navBox = await this.homePgNavBar.boundingBox();
    const logoutBox = await this.homePgLogoutBtn.boundingBox();

    expect(navBox).not.toBeNull();
    expect(logoutBox).not.toBeNull();

    // Verify Logout is positioned near the right edge
    const rightSpace = (navBox.x + navBox.width) - (logoutBox.x + logoutBox.width);
    expect(rightSpace).toBeLessThanOrEqual(30);

    // Verify navigation buttons are inside the toolbar
    expect(logoutBox.x).toBeGreaterThan(navBox.x);
  }
  
  /*async verifyNavBarElementsOrder(btnName)
  {
    const navButtons = [
      this.homePghomeBtn,
      this.homePgProgramBtn,
      this.homePgBatchBtn,
      this.homePgLogoutBtn
    ];

    const buttonBoxes = await Promise.all(navButtons.map(button => button.boundingBox()));

    buttonBoxes.forEach(box => { expect(box).not.toBeNull(); });

    // Verify navigation buttons appear from left to right
    for (let i = 0; i < buttonBoxes.length - 1; i++) {
      expect(buttonBoxes[i].x).toBeLessThan(buttonBoxes[i + 1].x);
    }
  }*/

  async verifyNavBarElementsOrder(buttonName) {

    const navButtons = [
        { name: 'Home', locator: this.homePghomeBtn },
        { name: 'Program', locator: this.homePgProgramBtn },
        { name: 'Batch', locator: this.homePgBatchBtn },
        { name: 'Logout', locator: this.homePgLogoutBtn }
    ];

    const buttonBoxes = await Promise.all( navButtons.map(button => button.locator.boundingBox()));

    buttonBoxes.forEach(box => { expect(box).not.toBeNull(); });

    // Sort navigation buttons based on their left-to-right position
    const sortedButtons = navButtons.map((button, index) => { 
      const buttonName = button.name;
      const xCoordinate = buttonBoxes[index].x;
      return { name: buttonName, x: xCoordinate };
    });

    sortedButtons.sort((a, b) => {return a.x - b.x;});

    // Find the requested button position
    const buttonIndex = sortedButtons.findIndex(
        button => button.name.toLowerCase() === buttonName.toLowerCase()
    );

    expect(buttonIndex).not.toBe(-1);

    // Return position in ordinal format
    return `${buttonIndex + 1}${['st', 'nd', 'rd'][buttonIndex] || 'th'} place`;
  }

  //Ranjana's code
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

  /* async verifyHomePageDisplay() {
    console.log('Current URL:', this.page.url());

    await this.page.screenshot({
        path: 'homepage-verification.png'
    });
  }*/

  //Ranjana's code
  async verifyHomePageDisplay() {
    await expect(this.logoutButton).toBeVisible();
  }

  async logout() {
    await expect(this.logoutButton).toBeVisible();
    await this.logoutButton.click();
  }

  async verifyWlecomMessageAvailablity()
  {
    await expect(this.homePgWlcmMsg).toBeVisible(); 
    await expect(this.homePgRoleLbl).toBeVisible(); 
  }

  /*async verifyBarChartAvailability()
  {
    await expect(this.homePgBarChrt).toBeVisible();
    const chartDetails = await this.page.evaluate(() => {

    const canvas = document.querySelector('mat-card-content canvas');
    const chart = window.Chart?.getChart?.(canvas);

    if (!chart) {
      return null;
    }
    return chart.data.datasets.map(dataset => dataset.label);
    });

    console.log('Chart diagnostic:', diagnostic);
    console.log('Chart dataset labels:', chartDetails);

    expect(chartDetails).not.toBeNull();
    expect(chartDetails).toContain('Active');
    expect(chartDetails).toContain('Inactive');
  }*/

  async verifyBarChartAvailability() {

    await expect(this.homePgBarChrt).toBeVisible();

    const chartDetails = await this.page.evaluate(() => {

      const chartInstances = window.Chart?.instances;

      if (!chartInstances) {
        return null;
      }

      const barChart = Object.values(chartInstances).find(chart => chart.config?.type === 'bar');

      if (!barChart) {
        return null;
      }

      return barChart.data.datasets.map(dataset => dataset.label);
    });

    console.log('Bar chart dataset labels:', chartDetails);

    expect(chartDetails).not.toBeNull();
    expect(chartDetails).toContain('Active');
    expect(chartDetails).toContain('Inactive');
  }

  async verifyCountCardAvailability(countCardName)
  {
    const cCardName = countCardName;
    switch (cCardName) {
      case 'User': {
        await expect(this.homePgUserCntCrdCnt).toBeVisible();
        await expect(this.homePgUserCntCrdLbl).toContainText('User');
      }
      break;

      case 'Program': {
        await expect(this.homePgPrgmCntCrdCnt).toBeVisible();
        await expect(this.homePgPrgmCntCrdLbl).toContainText('Programs')
      }
      break;
      
      case 'Staff': {
        await expect(this.homePgStaffCntCrdCnt).toBeVisible();
        await expect(this.homePgStaffCntCrdLbl).toContainText('Staff');
      }  
      break;
      case 'Batch': {
        await expect(this.homePgBatchCntCrdCnt).toBeVisible();
        await expect(this.homePgBatchCntCrdLbl).toContainText('Batches');
      }  
        break;
      default:
        throw new Error(`Count card - ${countCardName} not availble`);
    }

  }

  async verifyStaffTableAvailability()
  {
    await expect(this.homePgStaffDataTbl).toBeVisible(); 
  }
  
  async verifyStaffTableHeaderElements()
  {
    await expect(this.homePgStaffTblNumClmHdr).toBeVisible();
    await expect(this.homePgStaffTblFNameClmHdr).toBeVisible(); 
    await expect(this.homePgStaffTblLNameClmHdr).toBeVisible(); 
    await expect(this.homePgStaffTblPhnClmHdr).toBeVisible(); 
  } 
}

