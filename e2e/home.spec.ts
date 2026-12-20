import { test, expect } from "@playwright/test";
import { arriveUnlocked } from "./helpers";

test.describe("Home page", () => {
  test.beforeEach(async ({ page }) => {
    await arriveUnlocked(page);
    await page.goto("/");
  });

  test("navbar renders name, sections, hobbies and theme toggle", async ({ page }) => {
    const nav = page.getByRole("navigation", { name: "Primary" });
    await expect(nav.getByRole("button", { name: /Abhishek Mathews/ })).toBeVisible();
    for (const n of ["Experience", "Skills", "Education"]) {
      await expect(nav.getByRole("button", { name: n })).toBeVisible();
    }
    await expect(nav.getByRole("link", { name: "Hobbies" })).toBeVisible();
    await expect(nav.getByRole("button", { name: /toggle dark mode/i })).toBeVisible();
  });

  test("hero renders name, summary, résumé and contacts", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Abhishek Mathews", level: 1 })).toBeVisible();
    await expect(page.getByText(/8\+ years of experience/i)).toBeVisible();
    const resume = page.getByRole("link", { name: /download résumé/i });
    await expect(resume).toHaveAttribute("href", /blob\.vercel-storage\.com/);
    await expect(resume).toHaveAttribute("target", "_blank");
    await expect(page.getByRole("link", { name: /abhishekd\.mathews@gmail\.com/i }).first()).toBeVisible();
    await expect(page.getByText("McLean, VA", { exact: true })).toBeVisible();
  });

  test("experience lists every company with tenure", async ({ page }) => {
    const s = page.locator("#experience");
    await expect(s.getByRole("heading", { name: "Work experience" })).toBeVisible();
    for (const c of ["Alarm.com", "Extend", "Cloudreach"]) {
      await expect(s.getByRole("heading", { name: c })).toBeVisible();
    }
    await expect(s.getByText(/2 yrs 7 mo/)).toBeVisible();
  });

  test("skills, education and certifications render", async ({ page }) => {
    await expect(page.locator("#skills").getByText("Kubernetes")).toBeVisible();
    await expect(page.getByText("MS in Computer Science")).toBeVisible();
    await expect(page.getByText("Certified SysOps Associate")).toBeVisible();
  });

  test("footer links every channel", async ({ page }) => {
    await expect(page.getByRole("link", { name: /send email/i })).toHaveAttribute(
      "href",
      "mailto:abhishekd.mathews@gmail.com"
    );
    await expect(page.getByRole("link", { name: /linkedin profile/i })).toHaveAttribute(
      "href",
      "https://linkedin.com/in/mathewsabhishek"
    );
    await expect(page.getByRole("link", { name: /github profile/i })).toHaveAttribute(
      "href",
      "https://github.com/shaker-bot"
    );
  });
});
