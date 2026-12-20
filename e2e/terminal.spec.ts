import { test, expect } from "@playwright/test";

test.describe("Terminal intro", () => {
  test("greets the visitor and suggests help", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByText("Hello, I'm Abhishek Mathews.")).toBeVisible();
    await expect(page.getByText(/to see what you can do here/)).toBeVisible();
    await expect(page.getByLabel(/type a command/i)).toBeFocused();
  });

  test("help lists the commands", async ({ page }) => {
    await page.goto("/");
    const input = page.getByLabel(/type a command/i);
    await input.fill("help");
    await input.press("Enter");
    await expect(page.getByText("Available commands:")).toBeVisible();
  });

  test("open unlocks the site and is remembered on reload", async ({ page }) => {
    await page.goto("/");
    const input = page.getByLabel(/type a command/i);
    await input.fill("open");
    await input.press("Enter");
    await expect(page.getByRole("heading", { name: "Abhishek Mathews", level: 1 })).toBeVisible();
    await expect(input).toBeHidden();

    await page.reload();
    await expect(page.getByLabel(/type a command/i)).toBeHidden();
    await expect(page.getByRole("heading", { name: "Abhishek Mathews", level: 1 })).toBeVisible();
  });

  test("open experience unlocks and scrolls to that section", async ({ page }) => {
    await page.goto("/");
    const input = page.getByLabel(/type a command/i);
    await input.fill("open experience");
    await input.press("Enter");
    await expect(page.locator("#experience")).toBeInViewport({ ratio: 0.1 });
  });

  test("open projects goes to the Projects page", async ({ page }) => {
    await page.goto("/");
    const input = page.getByLabel(/type a command/i);
    await input.fill("open projects");
    await input.press("Enter");
    await expect(page).toHaveURL(/\/projects/);
    await expect(page.getByRole("heading", { name: "Dawa" })).toBeVisible();
  });

  test("Skip intro unlocks the site", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Skip intro" }).click();
    await expect(page.getByRole("heading", { name: "Abhishek Mathews", level: 1 })).toBeVisible();
  });

  test("the navbar terminal button brings the terminal back", async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem("am-unlocked", "1"));
    await page.goto("/");
    await page.getByRole("button", { name: "Open the terminal" }).click();
    await expect(page.getByLabel(/type a command/i)).toBeVisible();
  });
});
