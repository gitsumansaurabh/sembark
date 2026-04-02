import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("navigates to product detail page", async ({ page }) => {
    await page.goto("/");
    const productLink = page.locator('a[href^="/product/"]').first();
    await expect(productLink).toBeVisible({ timeout: 15000 });
    await productLink.click();
    await expect(page).toHaveURL(/\/product\/\d+\/details/);
    await expect(page.getByText("Add to Cart")).toBeVisible({ timeout: 10000 });
  });

  test("back button returns to listing", async ({ page }) => {
    await page.goto("/");
    const productLink = page.locator('a[href^="/product/"]').first();
    await expect(productLink).toBeVisible({ timeout: 15000 });
    await productLink.click();
    await expect(page).toHaveURL(/\/product\/\d+\/details/);
    await page.getByText("Back").click();
    await expect(page).toHaveURL("/");
  });

  test("navbar links work correctly", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /cart/i }).click();
    await expect(page).toHaveURL("/cart");
    await page.getByRole("link", { name: "Sembark Store" }).click();
    await expect(page).toHaveURL("/");
  });

  test("cart page shows empty state", async ({ page }) => {
    await page.goto("/cart");
    await expect(page.getByText("Your cart is empty")).toBeVisible();
    await expect(page.getByText("Continue Shopping")).toBeVisible();
  });
});
