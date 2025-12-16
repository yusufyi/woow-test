import { test, expect } from "@playwright/test";

test("add to cart and remove (button state + cart state)", async ({ page }) => {
  // 1) Login
await page.goto("http://localhost:5173/login");
  await page.getByTestId("login-username").fill("emilys");
  await page.getByTestId("login-password").fill("emilyspass");
  await page.getByTestId("login-submit").click();

  await expect(page).toHaveURL(/\/home/);
  await expect(page.getByTestId("home-title")).toBeVisible();
  await expect(page.getByTestId("home-user")).toBeVisible();

  // 3) İlk ürün ID'sini al
  const firstProduct = page.locator('[data-testid^="product-"]').first();
  const productTestId = await firstProduct.getAttribute("data-testid"); // e.g. product-1
  expect(productTestId).toBeTruthy();
  const productId = productTestId!.replace("product-", "");

  const addBtn = page.getByTestId(`add-to-cart-${productId}`);

  // Cart başlangıç boş
  await expect(page.getByTestId("cart-empty")).toBeVisible();
  await expect(page.getByTestId("cart-count")).toContainText("0");

  // 4) Sepete ekle
  await addBtn.click();

  // 5) Buton state: Added + disabled
  await expect(addBtn).toBeDisabled();
  await expect(addBtn).toHaveText("Added");

  // 6) Cart state: count 1, item görünüyor
  await expect(page.getByTestId("cart-count")).toContainText("1");
  await expect(page.getByTestId("cart-list")).toBeVisible();
  await expect(page.getByTestId(`cart-item-${productId}`)).toBeVisible();

  // 7) Remove
  await page.getByTestId(`remove-from-cart-${productId}`).click();

  // 8) Cart tekrar boş
  await expect(page.getByTestId("cart-empty")).toBeVisible();
  await expect(page.getByTestId("cart-count")).toContainText("0");

  // 9) Add butonu tekrar aktif ve yazı geri döndü
  await expect(addBtn).toBeEnabled();
  await expect(addBtn).toHaveText("Add to cart");
});