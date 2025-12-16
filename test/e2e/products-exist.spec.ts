import { test, expect } from "@playwright/test";

test("home page shows at least one product", async ({ page }) => {

await page.goto("http://localhost:5173/login");
  await page.getByTestId("login-username").fill("emilys");
  await page.getByTestId("login-password").fill("emilyspass");
  await page.getByTestId("login-submit").click();

  await expect(page).toHaveURL(/\/home/);
  await expect(page.getByTestId("home-title")).toBeVisible();
  await expect(page.getByTestId("home-user")).toBeVisible();

  // 4) User info var mı?
  await expect(page.getByTestId("home-user")).toBeVisible();

  // 5) Products list görünür mü? (yüklenmesini bekleyelim)
  await expect(page.getByTestId("products-list")).toBeVisible({ timeout: 15000 });

  // 6) En az 1 ürün var mı?
  const productCount = await page.locator('[data-testid^="product-"]').count();
  expect(productCount).toBeGreaterThan(0);

  // 7) En az 1 resim var mı?
  const imgCount = await page.locator('[data-testid^="product-"] img').count();
  expect(imgCount).toBeGreaterThan(0);
});