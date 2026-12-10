import {test, expect} from '@playwright/test';

test.describe("Wikipedia Tests", { tag: "@google" }, () => {
  test("should load the Wikipedia homepage", async ({ page }) => {
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle(/google/);
  });
});  