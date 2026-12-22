import { test as base } from "playwright-bdd";

import { LoginPage } from "../pages/LoginPage.js";
import { HomePage } from "../pages/HomePage.js";
import { EditProgramPage } from "../pages/EditProgramPage.js";
import { ProgramPage } from "../pages/ProgramPage.js"; //Degi
import { BatchPage } from "../pages/BatchPage.js"; // Degi
import { TestContext } from "../utils/TestContext.js"; //Degi
import { loadSessionStorage } from "../setup/sessionStorage.js";

export const test = base.extend({
  // Restore sessionStorage only for authenticated projects
  page: async ({ context }, use, testInfo) => {
    if (testInfo.project.name.startsWith("authenticated-")) {
      await loadSessionStorage(context, process.env.LMS_BASE_URL);
    }

    const page = await context.newPage();

    await use(page);

    await page.close();
  },

  loginPageFixture: async ({ page }, use) => {
    const loginPageObj = new LoginPage(page);
    await use(loginPageObj);
  },

  homePageFixture: async ({ page }, use) => {
    const homePageObj = new HomePage(page);
    await use(homePageObj);
  },

  loginDataFixture: async ({}, use) => {
    const loginDataEmptyObj = {};
    await use(loginDataEmptyObj);
  },

  programPageFixture: async ({ page }, use) => {
    const editProgramPageObj = new EditProgramPage(page);
    await use(editProgramPageObj);
  },
  //Degi
  addProgramPageFixture: async ({ page }, use) => {
    const addProgramPageObj = new ProgramPage(page);
    await use(addProgramPageObj);
  },
  batchPageFixture: async ({ page }, use) => {
    const batchPageObj = new BatchPage(page);
    await use(batchPageObj);
  },
  contextFixture: async ({}, use) => {
    await use(new TestContext());
  },
});

export { expect } from "@playwright/test";
