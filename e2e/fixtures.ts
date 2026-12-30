import { test as base, expect } from "@playwright/test";

/*
  The server-rendered page is readable before its scripts load, so a
  test can find a button and click it before the click does anything.
  This `page.goto` waits until the page says it is interactive (see
  app/template.tsx). Specs that run with JavaScript off import from
  @playwright/test instead.
*/
export const test = base.extend({
  page: async ({ page }, use) => {
    const goto = page.goto.bind(page);
    page.goto = async (url, options) => {
      const response = await goto(url, options);
      await page.locator("html[data-hydrated]").waitFor({ state: "attached" });
      return response;
    };
    await use(page);
  },
});

export { expect };
