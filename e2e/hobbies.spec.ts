import { test, expect } from "@playwright/test";

test.describe("Hobbies page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/hobbies");
  });

  test("renders the page title in the document", async ({ page }) => {
    await expect(page).toHaveTitle(/hobbies/i);
  });

  test("navbar renders on hobbies page", async ({ page }) => {
    await expect(page.getByRole("link", { name: "Abhishek Mathews" }).first()).toBeVisible();
  });

  test("navbar Hobbies link is highlighted as active", async ({ page }) => {
    const hobbiesLink = page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Hobbies" });
    await expect(hobbiesLink).toBeVisible();
    await expect(hobbiesLink).toHaveAttribute("aria-current", "page");
  });

  test("renders hobby category cards", async ({ page }) => {
    await expect(page.getByText("Video Games")).toBeVisible();
    await expect(page.getByText("TV Shows")).toBeVisible();
    await expect(page.getByText("Reading")).toBeVisible();
  });

  test("footer renders on hobbies page", async ({ page }) => {
    await expect(page.getByText("Let's build something that holds up.")).toBeVisible();
  });
});
