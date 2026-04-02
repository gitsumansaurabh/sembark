import { test, expect } from "@playwright/test";

test.describe("Cart", () => {
  test("add product to cart from detail page", async ({ page }) => {
    await page.goto("/");
    const productLink = page.locator('a[href^="/product/"]').first();
    await expect(productLink).toBeVisible({ timeout: 15000 });
    await productLink.click();
    await expect(page).toHaveURL(/\/product\/\d+\/details/);

    await page.getByRole("button", { name: "Add to Cart" }).click();
    await expect(page.getByText("1 in cart")).toBeVisible();

    // Badge should show in navbar
    const badge = page.locator('[aria-label*="items in cart"]');
    await expect(badge).toBeVisible();
  });

  test("cart badge updates on adding items", async ({ page }) => {
    await page.goto("/");
    const productLink = page.locator('a[href^="/product/"]').first();
    await expect(productLink).toBeVisible({ timeout: 15000 });
    await productLink.click();

    await page.getByRole("button", { name: "Add to Cart" }).click();
    await page.getByRole("button", { name: "Add to Cart" }).click();
    await expect(page.getByText("2 in cart")).toBeVisible();
  });

  test("remove item from cart", async ({ page }) => {
    await page.goto("/");
    const productLink = page.locator('a[href^="/product/"]').first();
    await expect(productLink).toBeVisible({ timeout: 15000 });
    await productLink.click();

    await page.getByRole("button", { name: "Add to Cart" }).click();
    await page.getByRole("link", { name: /cart/i }).click();
    await expect(page).toHaveURL("/cart");

    const removeButton = page.getByRole("button", { name: /remove/i }).first();
    await expect(removeButton).toBeVisible();
    await removeButton.click();
    await expect(page.getByText("Your cart is empty")).toBeVisible();
  });

  test("quantity controls work", async ({ page }) => {
    await page.goto("/");
    const productLink = page.locator('a[href^="/product/"]').first();
    await expect(productLink).toBeVisible({ timeout: 15000 });
    await productLink.click();

    await page.getByRole("button", { name: "Add to Cart" }).click();
    await page.getByRole("link", { name: /cart/i }).click();

    // Increase quantity
    const increaseBtn = page.getByRole("button", { name: /increase/i }).first();
    await increaseBtn.click();
    await expect(page.locator(".tabular-nums").first()).toHaveText("2");

    // Decrease quantity
    const decreaseBtn = page.getByRole("button", { name: /decrease/i }).first();
    await decreaseBtn.click();
    await expect(page.locator(".tabular-nums").first()).toHaveText("1");
  });
});
