import type { Page } from "@playwright/test";

/** Arrive as a returning visitor: the terminal gate is already unlocked. */
export async function arriveUnlocked(page: Page) {
  await page.addInitScript(() => sessionStorage.setItem("am-site-unlocked", "1"));
}

/** Wait until the page has hydrated and unlocked (the hero terminal only mounts then). */
export async function waitForUnlocked(page: Page) {
  await page.locator("#top .term").waitFor();
}
