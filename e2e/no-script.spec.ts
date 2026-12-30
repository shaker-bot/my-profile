import { test, expect } from "@playwright/test";

/*
  With scripts off nothing can dismiss the terminal or run the entrance
  animations, so the server-rendered page has to be readable as it is.
*/
test.describe("Without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("home page shows its content and no terminal", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { name: "Abhishek Mathews", level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: /download resume/i })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Work experience" })).toBeVisible();
    await expect(page.getByText("Skip intro")).toBeHidden();
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
  });

  test("projects page shows its content", async ({ page }) => {
    await page.goto("/projects");
    await expect(page.getByRole("heading", { name: "Side projects", level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Dawa" })).toBeVisible();
  });

  test("case study shows its content", async ({ page }) => {
    await page.goto("/projects/mashle");
    await expect(page.getByRole("heading", { name: "Mashle", level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Rooms without accounts" })).toBeVisible();
  });

  test("hobbies page shows its content", async ({ page }) => {
    await page.goto("/hobbies");
    await expect(page.getByRole("heading", { name: "Beyond the Code" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Video Games" })).toBeVisible();
  });
});
