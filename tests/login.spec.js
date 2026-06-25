import { test, expect } from "@playwright/test";
import { config } from "../config";
import { locator } from "../locators/login";
import data from "../data/login.data.json";

const loginTester = (key, data) => {
  test(`Login - ${key}`, async ({ page }) => {
    await page.goto(config.BASE_URL);

    const iterationCount = data.iterationCount || 1;

    for (let i = 0; i < iterationCount; i++) {
      await page.locator(locator.email).fill(data.username);
      await page.locator(locator.password).fill(data.password);
      await page.locator(locator.loginButton).click();
    }

    if (data.expectedPage) {
      await expect(page).toHaveURL(
        `${config.BASE_URL}${data.expectedPage}`
      );
    }

    if (data.expectedError) {
      await expect(page.locator("body")).toContainText(
        data.expectedError,
        { timeout: 10000 }
      );
    }
  });
};

Object.entries(data).forEach(([key, value]) => {
  loginTester(key, value);
});