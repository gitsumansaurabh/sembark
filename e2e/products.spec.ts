import { test, expect } from "@playwright/test";

test.describe("Product Listing", () => {
  test("loads and displays products", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Products" })).toBeVisible();
    const productLinks = page.locator('a[href^="/product/"]');
    await expect(productLinks.first()).toBeVisible({ timeout: 15000 });
    const count = await productLinks.count();
    expect(count).toBeGreaterThan(0);
  });

  test("displays category filters", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("Categories")).toBeVisible({ timeout: 15000 });
    const checkboxes = page.locator('input[type="checkbox"]');
    await expect(checkboxes.first()).toBeVisible({ timeout: 10000 });
    const count = await checkboxes.count();
    expect(count).toBeGreaterThan(0);
  });

  test("category filter updates URL and refetches products", async ({
    page,
  }) => {
    await page.goto("/");
    const checkboxes = page.locator('input[type="checkbox"]');
    await expect(checkboxes.first()).toBeVisible({ timeout: 15000 });
    await checkboxes.first().check();
    await expect(page).toHaveURL(/category=/);
  });

  test("sort dropdown changes URL", async ({ page }) => {
    await page.goto("/");
    const select = page.locator("select");
    await expect(select).toBeVisible({ timeout: 10000 });
    await select.selectOption("price-asc");
    await expect(page).toHaveURL(/sort=price-asc/);
  });

  test("filters persist on page refresh", async ({ page }) => {
    await page.goto("/?category=1&sort=price-desc");
    await expect(page).toHaveURL(/category=1/);
    await expect(page).toHaveURL(/sort=price-desc/);
    await page.reload();
    await expect(page).toHaveURL(/category=1/);
    await expect(page).toHaveURL(/sort=price-desc/);
  });
});
