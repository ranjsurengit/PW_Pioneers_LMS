import { createBdd } from "playwright-bdd";
import { test, expect } from "../fixtures/fixtures.js";

const { Given, When } = createBdd(test);

Given("Admin is logged in to LMS Portal for Batch test", async ({ page }) => {
  //await loginPageFixture.launchURL();
  await page.goto("/");
  await expect(page.getByText("Dashboard", { exact: true })).toBeVisible();
});

// Given("Admin is on home page after Login", async ({ page }) => {
//   await expect(page.getByText("Dashboard", { exact: true })).toBeVisible();
// });

When("Admin clicks {string} on the navigation-bar", async ({ page }, menu) => {
  await page.getByRole("button", { name: menu }).click();
});
