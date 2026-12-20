import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  // Start past the terminal intro; it has its own spec.
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem("am-unlocked", "1"));
  });

  test("clicking Hobbies link navigates to /hobbies", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Hobbies", exact: true }).click();
    await expect(page).toHaveURL(/\/hobbies/);
    await expect(page.getByText("Video Games")).toBeVisible();
  });

  test("clicking Projects link navigates to /projects", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Projects", exact: true }).click();
    await expect(page).toHaveURL(/\/projects/);
    await expect(page.getByRole("heading", { name: "Dawa" })).toBeVisible();
    await expect(page.getByRole("img", { name: /Dawa's Today screen/ })).toBeVisible();
  });

  test("clicking AM logo on hobbies page scrolls to top (stays on page)", async ({
    page,
  }) => {
    await page.goto("/hobbies");
    await page.getByRole("button", { name: "AM", exact: true }).click();
    // AM button calls scrollTo on hobbies page — URL stays at /hobbies
    await expect(page).toHaveURL(/\/hobbies/);
  });

  test("View My Work button scrolls to experience section", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /view my work/i }).click();
    // After scroll, the experience section should be in the viewport
    const section = page.locator("#experience");
    await expect(section).toBeInViewport({ ratio: 0.1 });
  });

  test("navbar Experience button scrolls to experience section", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Experience" }).click();
    await expect(page.locator("#experience")).toBeInViewport({ ratio: 0.1 });
  });

  test("navbar Skills button scrolls to skills section", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Skills" }).click();
    await expect(page.locator("#skills")).toBeInViewport({ ratio: 0.1 });
  });

  test("navbar Education button scrolls to education section", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Education" }).click();
    await expect(page.locator("#education")).toBeInViewport({ ratio: 0.1 });
  });

  test("back to top button appears after scrolling and returns to top", async ({
    page,
  }) => {
    await page.goto("/");
    const btn = page.getByRole("button", { name: /scroll back to top/i });
    await expect(btn).toBeHidden();

    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight / 2, behavior: "instant" })
    );
    await expect(btn).toBeVisible();

    // Must be docked inside the viewport (fixed), not sitting in page flow
    const viewport = page.viewportSize()!;
    const box = (await btn.boundingBox())!;
    expect(box.y).toBeGreaterThan(0);
    expect(box.y + box.height).toBeLessThanOrEqual(viewport.height);
    expect(box.x + box.width).toBeLessThanOrEqual(viewport.width);

    await btn.click();
    await expect
      .poll(() => page.evaluate(() => window.scrollY), { timeout: 10_000 })
      .toBeLessThan(50);
    await expect(btn).toBeHidden();
  });
});
