import { test, expect } from "@playwright/test";
import { arriveUnlocked, waitForUnlocked } from "./helpers";

test.describe("Navigation", () => {
  test.beforeEach(async ({ page }) => {
    await arriveUnlocked(page);
  });

  test("Hobbies link navigates to /hobbies", async ({ page }) => {
    await page.goto("/");
    await waitForUnlocked(page);
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Hobbies" }).click();
    await expect(page).toHaveURL(/\/hobbies/);
    await expect(page.getByText("Video Games")).toBeVisible();
  });

  test("See my work scrolls to experience", async ({ page }) => {
    await page.goto("/");
    await waitForUnlocked(page);
    await page.getByRole("button", { name: /see my work/i }).click();
    await expect(page.locator("#experience")).toBeInViewport({ ratio: 0.1 });
  });

  for (const [label, id] of [["Experience", "experience"], ["Skills", "skills"], ["Education", "education"]]) {
    test(`navbar ${label} scrolls to its section`, async ({ page }) => {
      await page.goto("/");
    await waitForUnlocked(page);
      await page.getByRole("navigation", { name: "Primary" }).getByRole("button", { name: label }).click();
      await expect(page.locator(`#${id}`)).toBeInViewport({ ratio: 0.1 });
    });
  }

  test("back to top appears after scrolling and returns to top", async ({ page }) => {
    await page.goto("/");
    await waitForUnlocked(page);
    const btn = page.getByRole("button", { name: /scroll back to top/i });
    await expect(btn).toBeHidden();
    await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight / 2, behavior: "instant" }));
    await expect(btn).toBeVisible();
    await btn.click();
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 10_000 }).toBeLessThan(50);
  });
});
