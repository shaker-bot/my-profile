import { test, expect } from "@playwright/test";

test.describe("Terminal intro", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("greets the visitor and suggests help", async ({ page }) => {
    const gate = page.getByRole("dialog", { name: "Welcome terminal" });
    await expect(gate).toBeVisible();
    await expect(gate.getByText(/Hello, and welcome/)).toBeVisible();
    await expect(gate.getByText(/to see what you can do here/)).toBeVisible();
  });

  test("help lists the commands", async ({ page }) => {
    await expect(page.getByText(/to see what you can do here/)).toBeVisible();
    await page.keyboard.type("help");
    await page.keyboard.press("Enter");
    await expect(page.getByText("list these commands")).toBeVisible();
  });

  test("unlock opens the site and docks the terminal in the hero", async ({ page }) => {
    await expect(page.getByText(/to see what you can do here/)).toBeVisible();
    await page.keyboard.type("unlock");
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.getByRole("heading", { name: "Abhishek Mathews", level: 1 })).toBeVisible();
    await expect(page.getByText(/Unlocked\. Welcome in/)).toBeVisible();
    // Remembered for the session
    await page.reload();
    await expect(page.getByRole("dialog")).toBeHidden();
  });

  test("the quiet button opens the site without typing", async ({ page }) => {
    await page.getByRole("button", { name: /Open the site/ }).click();
    await expect(page.getByRole("dialog")).toBeHidden();
  });

  test("the hero terminal keeps working after unlock", async ({ page }) => {
    await page.getByRole("button", { name: /Open the site/ }).click();
    await page.locator("#top .term").click();
    await page.keyboard.type("education");
    await page.keyboard.press("Enter");
    await expect(page.locator("#education")).toBeInViewport({ ratio: 0.1 });
  });
});
