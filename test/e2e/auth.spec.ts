import { test, expect } from "@playwright/test";

test("login -> home -> logout", async ({ page }) => {
await page.goto("http://localhost:5173/login");
  await page.getByTestId("login-username").fill("emilys");
  await page.getByTestId("login-password").fill("emilyspass");
  await page.getByTestId("login-submit").click();

  await expect(page).toHaveURL(/\/home/);
  await expect(page.getByTestId("home-title")).toBeVisible();
  await expect(page.getByTestId("home-user")).toBeVisible();

  await page.getByTestId("logout").click();
  await expect(page).toHaveURL(/\/login/);
});