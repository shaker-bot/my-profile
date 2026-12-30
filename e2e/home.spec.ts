import { test, expect } from "./fixtures";

test.describe("Home page (unlocked)", () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem("am-unlocked", "1"));
    await page.goto("/");
  });

  // --- Navbar ---
  test("navbar renders the AM monogram and section links", async ({ page }) => {
    await expect(page.getByRole("link", { name: "Abhishek Mathews, home" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Experience", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Skills", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Education", exact: true })).toBeVisible();
    await expect(page.getByRole("link", { name: "Hobbies", exact: true })).toBeVisible();
  });

  // --- Hero ---
  test("hero renders name, bio and actions", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Abhishek Mathews", level: 1 })).toBeVisible();
    await expect(page.getByText(/8\+ years of experience/i)).toBeVisible();
    const resume = page.getByRole("link", { name: /download resume/i });
    await expect(resume).toHaveAttribute("href", /blob\.vercel-storage\.com/);
    await expect(resume).toHaveAttribute("target", "_blank");
    await expect(page.getByRole("button", { name: /view my work/i })).toBeVisible();
  });

  test("hero renders contact links and location", async ({ page }) => {
    const hero = page.locator("section", { has: page.locator("#hero-heading") });
    await expect(hero.getByRole("link", { name: "Email" })).toHaveAttribute("href", "mailto:abhishekd.mathews@gmail.com");
    await expect(hero.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", /linkedin\.com/);
    await expect(hero.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", /github\.com/);
    await expect(hero.getByText("McLean, VA", { exact: true })).toBeVisible();
  });

  test("hero portrait is the small, metadata-free image", async ({ page }) => {
    const portrait = page.getByRole("img", { name: "Abhishek Mathews" });
    await expect(portrait).toHaveAttribute("src", "/portrait.webp");
    const res = await page.request.get("/portrait.webp");
    expect(res.ok()).toBe(true);
    expect((await res.body()).length).toBeLessThan(300_000);
  });

  // --- Link previews ---
  test("head carries the tags a pasted link needs for its preview", async ({ page }) => {
    const content = (selector: string) => page.locator(selector).getAttribute("content");
    expect(await content('meta[property="og:title"]')).toMatch(/Abhishek Mathews/);
    expect(await content('meta[property="og:description"]')).toBeTruthy();
    expect(await content('meta[property="og:url"]')).toBe("https://shakerbot.dev");
    expect(await content('meta[property="og:image"]')).toBe("https://shakerbot.dev/og.jpg");
    expect(await content('meta[property="og:image:width"]')).toBe("1200");
    expect(await content('meta[property="og:image:height"]')).toBe("630");
    expect(await content('meta[name="twitter:card"]')).toBe("summary_large_image");
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://shakerbot.dev");
    expect((await page.request.get("/og.jpg")).ok()).toBe(true);
  });

  // --- Side projects ---
  test("features every side project between the results and the experience", async ({ page }) => {
    const section = page.locator("section", { has: page.locator("#featured-projects-heading") });
    await section.scrollIntoViewIfNeeded();
    await expect(section.getByRole("heading", { name: "Side projects", level: 2 })).toBeVisible();
    for (const name of ["Dawa", "Mashle", "Noidisbo", "Blood Boy"]) {
      await expect(section.getByRole("heading", { name, level: 3 })).toBeVisible();
    }
    await expect(section.getByRole("img", { name: /Mashle's landing page/ })).toBeVisible();
    await expect(section.getByRole("link", { name: /see my side projects/i })).toHaveAttribute("href", "/projects");
  });

  test("a project card opens that project's write-up on the Projects page", async ({ page }) => {
    const section = page.locator("section", { has: page.locator("#featured-projects-heading") });
    // Clicking the screenshot, not the name: the whole card is the link.
    const card = section.getByRole("article").filter({ hasText: "Noidisbo" });
    await card.click({ position: { x: 120, y: 160 } });
    await expect(page).toHaveURL(/\/projects#noidisbo$/);
    await expect(page.getByRole("heading", { name: "Noidisbo", level: 2 })).toBeInViewport();
    await expect(page.getByRole("heading", { name: "Dawa", level: 2 })).not.toBeInViewport();
  });

  test("the card of a project with a case study opens the case study", async ({ page }) => {
    const section = page.locator("section", { has: page.locator("#featured-projects-heading") });
    const card = section.getByRole("article").filter({ hasText: "Mashle" });
    await expect(card.getByText("Case study")).toBeVisible();
    await card.click({ position: { x: 120, y: 160 } });
    await expect(page).toHaveURL(/\/projects\/mashle$/);
    await expect(page.getByRole("heading", { name: "Mashle", level: 1 })).toBeVisible();
  });

  // --- Experience ---
  test("experience lists every role and switches the open record", async ({ page }) => {
    const exp = page.locator("#experience");
    await expect(exp.getByRole("heading", { name: "Work experience" })).toBeVisible();
    await expect(exp.getByRole("tab")).toHaveCount(5);
    await expect(exp.getByRole("tabpanel")).toContainText("Auth0 headless authentication flow");

    await exp.getByRole("tab", { name: /Extend/ }).click();
    await expect(exp.getByRole("tabpanel")).toContainText("Customer-Facing Portal");
    await expect(exp.getByRole("tabpanel")).toContainText("1 yr");
  });

  // --- Skills ---
  test("skills section renders all groups", async ({ page }) => {
    const skills = page.locator("#skills");
    await expect(skills.getByRole("heading", { name: /skills & expertise/i })).toBeVisible();
    for (const g of ["Programming languages", "Cloud platforms", "DevOps tools", "Developer tools", "Databases"]) {
      await expect(skills.getByText(g, { exact: true })).toBeVisible();
    }
    await expect(skills.getByText("Kubernetes")).toBeVisible();
  });

  // --- Education ---
  test("education section renders degrees and certifications", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Education", exact: true })).toBeVisible();
    await expect(page.getByText("MS in Computer Science")).toBeVisible();
    await expect(page.getByText("George Mason University")).toBeVisible();
    await expect(page.getByRole("heading", { name: "Certifications" })).toBeVisible();
    await expect(page.getByText("Certified SysOps Associate")).toBeVisible();
  });

  // --- Footer ---
  test("footer renders contact channels", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Let's connect" })).toBeVisible();
    await expect(page.getByRole("link", { name: /linkedin profile/i })).toHaveAttribute("href", "https://linkedin.com/in/mathewsabhishek");
    await expect(page.getByRole("link", { name: /github profile/i })).toHaveAttribute("href", "https://github.com/shaker-bot");
    await expect(page.getByRole("link", { name: /send email/i })).toHaveAttribute("href", "mailto:abhishekd.mathews@gmail.com");
    await expect(page.locator("footer").getByText(new RegExp(String(new Date().getFullYear())))).toBeVisible();
  });
});
