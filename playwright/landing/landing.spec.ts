import { test } from "@playwright/test";
import { runDir } from "../utils/timestamp";

/**
 * Landing / public marketing screenshots.
 * Output: playwright/landing/<timestamp>/...
 */
test.describe("landing", () => {
  test("capture landing page", async ({ page }) => {
    const dir = runDir("landing");

    await page.goto("/");
    await page.waitForLoadState("networkidle");

    // Full-page capture
    await page.screenshot({ path: `${dir}/landing-full.jpg`, fullPage: true, type: "jpeg", quality: 80 });

    // Above-the-fold hero
    await page.screenshot({ path: `${dir}/landing-hero.jpg`, type: "jpeg", quality: 80 });
  });
});