import { test, expect } from "@playwright/test";

test.describe("Terminal intro", () => {
  test("greets, lists commands and unlocks the site", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("Hello, I'm Abhishek Mathews.")).toBeVisible();
    await expect(page.getByText(/Type "help" to see the commands/)).toBeVisible();

    const input = page.getByLabel("Type a command");
    await input.fill("help");
    await input.press("Enter");
    await expect(page.getByText(/open \[section\]/)).toBeVisible();

    await input.fill("open");
    await input.press("Enter");
    await expect(input).toBeHidden();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("open <section> lands on that section", async ({ page }) => {
    await page.goto("/");
    const input = page.getByLabel("Type a command");
    await input.fill("open skills");
    await input.press("Enter");
    await expect(page.locator("#skills")).toBeInViewport({ ratio: 0.1 });
  });

  test("stays unlocked for the session", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Skip intro" }).click();
    await page.reload();
    await expect(page.getByLabel("Type a command")).toBeHidden();
  });
});
