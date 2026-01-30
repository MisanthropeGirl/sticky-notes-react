import { test, expect } from "@playwright/test";

test.describe("Setup", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("http://localhost:5173/");
  });

  test("App has title", async ({ page }) => {
    await expect(page).toHaveTitle(/Sticky Notes - Clarissa Clement/);
  });

  test("Title is on screen", async ({ page }) => {
    await expect(page.getByText(/Sticky Notes/)).toBeVisible();
  });
});
