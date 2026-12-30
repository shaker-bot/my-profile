import { test, expect } from "./fixtures";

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

  for (const path of ["/projects", "/hobbies"]) {
    test(`the logo goes back to the home page from ${path}`, async ({ page }) => {
      await page.goto(path);
      await page.getByRole("link", { name: "Abhishek Mathews, home" }).click();
      await expect(page).toHaveURL(/\/$/);
      await expect(page.getByRole("heading", { name: "Abhishek Mathews", level: 1 })).toBeVisible();
    });
  }

  test("the logo on the home page scrolls to the top and stays there", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" }));
    await page.getByRole("link", { name: "Abhishek Mathews, home" }).click();
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 10_000 }).toBeLessThan(50);
    await expect(page).toHaveURL(/\/$/);
  });

  test("the navbar looks the same on every page", async ({ page }) => {
    // Where each item sits, and whether the terminal button is there.
    const layout = async () => {
      const nav = page.getByRole("navigation", { name: "Primary" });
      const boxes: Record<string, number> = {};
      for (const name of ["Abhishek Mathews, home", "Experience", "Skills", "Education", "Projects", "Hobbies"]) {
        boxes[name] = Math.round((await nav.getByRole("link", { name, exact: true }).boundingBox())!.x);
      }
      boxes.terminal = Math.round((await nav.getByRole("button", { name: "Open the terminal" }).boundingBox())!.x);
      return boxes;
    };

    await page.goto("/");
    const home = await layout();

    await page.getByRole("link", { name: "Projects", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Side projects", level: 1 })).toBeVisible();
    expect(await layout()).toEqual(home);

    await page.getByRole("link", { name: "Hobbies", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Beyond the Code" })).toBeVisible();
    expect(await layout()).toEqual(home);
  });

  test("the terminal button on another page goes home and opens the terminal", async ({ page }) => {
    await page.goto("/projects");
    await page.getByRole("button", { name: "Open the terminal" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByText("Hello, I'm Abhishek Mathews.")).toBeVisible();
  });

  test("an unknown address shows the site's own 404 page", async ({ page }) => {
    await page.goto("/no-such-page");
    await expect(page.getByRole("heading", { name: "Nothing lives here" })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Primary" })).toBeVisible();
    await page.getByRole("link", { name: "Back to the home page" }).click();
    await expect(page).toHaveURL(/\/$/);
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
    await page.getByRole("link", { name: "Experience", exact: true }).click();
    await expect(page.locator("#experience")).toBeInViewport({ ratio: 0.1 });
  });

  test("navbar Skills button scrolls to skills section", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Skills", exact: true }).click();
    await expect(page.locator("#skills")).toBeInViewport({ ratio: 0.1 });
  });

  test("navbar Education button scrolls to education section", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Education", exact: true }).click();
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

  for (const path of ["/", "/projects", "/hobbies"]) {
    test(`navbar stays pinned to the top while ${path} scrolls`, async ({ page }) => {
      await page.goto(path);
      const nav = page.getByRole("navigation", { name: "Primary" });
      await expect(nav).toBeVisible();

      // Short pages need room to scroll, so the check means the same everywhere.
      await page.addStyleTag({ content: "body { min-height: 300vh; }" });
      await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
      await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(800);

      // Fixed means it is still at the top of the viewport, not 900px above it.
      await expect
        .poll(async () => (await nav.boundingBox())!.y)
        .toBeGreaterThanOrEqual(0);
      await expect(nav).toBeInViewport();
      await expect(page.getByRole("link", { name: "Abhishek Mathews, home" })).toBeInViewport();
    });
  }

  test("the navbar is the same element on every page, not rebuilt per page", async ({ page }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    // A mark on the element survives only if the element itself does.
    await nav.evaluate((el) => el.setAttribute("data-kept", "1"));

    await page.getByRole("link", { name: "Projects", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Side projects", level: 1 })).toBeVisible();
    await expect(nav).toHaveAttribute("data-kept", "1");

    await page.getByRole("link", { name: "Hobbies", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Beyond the Code" })).toBeVisible();
    await expect(nav).toHaveAttribute("data-kept", "1");

    await page.getByRole("link", { name: "Experience", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Work experience" })).toBeInViewport();
    await expect(nav).toHaveAttribute("data-kept", "1");
    // Back on the home page, the section under the reader is highlighted again,
    // and nothing is highlighted once the reader is above the first section.
    const experience = page.getByRole("link", { name: "Experience", exact: true });
    await expect(experience).toHaveAttribute("aria-current", "location");
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await expect(experience).not.toHaveAttribute("aria-current", "location");
  });

  test("a page change never leaves a filter or transform on the page wrapper", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Projects", exact: true }).click();
    await expect(page.getByRole("heading", { name: "Side projects", level: 1 })).toBeVisible();
    const wrapper = page.locator("#main-content").locator("xpath=..");
    await expect.poll(() => wrapper.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    expect(await wrapper.evaluate((el) => getComputedStyle(el).filter)).toBe("none");
    expect(await wrapper.evaluate((el) => getComputedStyle(el).transform)).toBe("none");
  });
});

test.describe("Case study", () => {
  test("opens from its project on the Projects page and keeps Projects highlighted", async ({ page }) => {
    await page.goto("/projects");
    await page.getByRole("link", { name: "Read the case study for Mashle" }).click();
    await expect(page).toHaveURL(/\/projects\/mashle$/);
    await expect(page.getByRole("heading", { name: "Mashle", level: 1 })).toBeVisible();
    await expect(page).toHaveTitle(/Mashle case study/);
    await expect(page.getByRole("link", { name: "Projects", exact: true })).toHaveAttribute("aria-current", "page");
  });

  test("covers the story from what it is to how it shipped", async ({ page }) => {
    await page.goto("/projects/mashle");
    for (const name of ["What it is", "What it had to do", "How it's built, and why", "What that costs", "Tested and shipped"]) {
      await expect(page.getByRole("heading", { name, level: 2 })).toBeVisible();
    }
    await expect(page.getByRole("link", { name: /^lib\/deal\.ts/ })).toHaveAttribute(
      "href",
      "https://github.com/shaker-bot/mashle/blob/main/lib/deal.ts",
    );
  });

  test("goes back to its project on the Projects page", async ({ page }) => {
    await page.goto("/projects/mashle");
    await page.getByRole("link", { name: "All projects" }).click();
    await expect(page).toHaveURL(/\/projects#mashle$/);
    await expect(page.getByRole("heading", { name: "Mashle", level: 2 })).toBeInViewport();
  });

  test("fits a phone without scrolling sideways", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/projects/mashle");
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBe(0);
  });
});
