import { test, expect } from "@playwright/test";
import { config } from "../config";
import { locator as loginLocator } from "../locators/login";
import loginData from "../data/login.data.json";

test("Navigate to Recruitment Page", async ({ page }) => {
  await page.goto(config.BASE_URL);

  await page.locator(loginLocator.email).fill(
    loginData.success.username
  );

  await page.locator(loginLocator.password).fill(
    loginData.success.password
  );

  await page.locator(loginLocator.loginButton).click();

  await expect(page).toHaveURL(`${config.BASE_URL}/home`);

  await page.getByText("Recruitment").click();

  console.log("After click:", page.url());

  await expect(page).toHaveURL(
    `${config.BASE_URL}/jobs`
  );
});