import { test, expect } from "./fixtures";

test.describe("Hobbies page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/hobbies");
  });

  test("renders the page title in the document", async ({ page }) => {
    await expect(page).toHaveTitle(/hobbies/i);
  });

  test("navbar renders on hobbies page", async ({ page }) => {
    await expect(page.getByRole("link", { name: "Abhishek Mathews, home" })).toBeVisible();
  });

  test("navbar Hobbies link is highlighted as active", async ({ page }) => {
    const hobbiesLink = page.getByRole("link", { name: "Hobbies", exact: true });
    await expect(hobbiesLink).toBeVisible();
    await expect(hobbiesLink).toHaveAttribute("aria-current", "page");
  });

  test("renders hobby category cards", async ({ page }) => {
    await expect(page.getByText("Video Games")).toBeVisible();
    await expect(page.getByText("TV Shows")).toBeVisible();
    await expect(page.getByText("Reading")).toBeVisible();
  });

  test("never shows unfilled placeholder entries", async ({ page }) => {
    await expect(page.getByText("Book Title")).toHaveCount(0);
    await expect(page.getByText("Artist / Album")).toHaveCount(0);
    // Reading has no entries yet, so there is nothing to open.
    await expect(page.getByRole("button", { name: /Reading/ })).toHaveCount(0);
  });

  test("side projects lists everything on the Projects page", async ({ page }) => {
    await page.getByRole("button", { name: /Side Projects/ }).click();
    for (const name of ["Dawa", "Mashle", "Noidisbo", "Blood Boy"]) {
      await expect(page.getByText(name, { exact: true })).toBeVisible();
    }
  });

  test("canonical URL and preview tags point at this page", async ({ page }) => {
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://shakerbot.dev/hobbies");
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", "https://shakerbot.dev/hobbies");
  });

  test("footer renders on hobbies page", async ({ page }) => {
    await expect(page.getByText("Let's connect")).toBeVisible();
  });
});
