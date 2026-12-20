import { test, expect } from "@playwright/test";

/* Start every test past the terminal intro. */
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("am-site-unlocked", "1"));
});

test.describe("Home page", () => {
  test.beforeEach(async ({ page }) => page.goto("/"));

  test("shows the offer, résumé and portrait", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toContainText("cloud platforms");
    await expect(page.getByRole("link", { name: /download résumé/i })).toHaveAttribute("href", /blob\.vercel-storage\.com/);
    await expect(page.getByRole("img", { name: /abhishek mathews/i })).toBeVisible();
  });

  test("nav links scroll to their sections", async ({ page }) => {
    for (const id of ["experience", "skills", "education"]) {
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: new RegExp(id, "i") }).click();
      await expect(page.locator(`#${id}`)).toBeInViewport({ ratio: 0.1 });
    }
  });

  test("theme toggle switches to dark", async ({ page }) => {
    await page.getByRole("button", { name: /toggle dark mode/i }).click();
    await expect(page.locator("html")).toHaveClass(/dark/);
  });
});

test.describe("Hobbies page", () => {
  test("navigates there and marks it current", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Hobbies" }).click();
    await expect(page).toHaveURL(/\/hobbies/);
    await expect(page.getByRole("link", { name: "Hobbies" }).first()).toHaveAttribute("aria-current", "page");
    await expect(page.getByText("Video Games")).toBeVisible();
  });

  test("has no terminal intro", async ({ page }) => {
    await page.context().clearCookies();
    await page.goto("/hobbies");
    await expect(page.getByLabel("Type a command")).toHaveCount(0);
  });
});
