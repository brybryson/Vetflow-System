import { test } from "@playwright/test";
import { runDir } from "../utils/timestamp";

/**
 * Staff login / dashboard-preview screenshots.
 * Output: playwright/staff/<timestamp>/...
 */
test.describe("staff", () => {
  test("capture staff login", async ({ page }) => {
    const dir = runDir("staff");

    await page.goto("/staff/login");
    await page.waitForLoadState("networkidle");

    // Full-page capture
    await page.screenshot({ path: `${dir}/staff-login-full.jpg`, fullPage: true, type: "jpeg", quality: 80 });

    // Login card viewport
    await page.screenshot({ path: `${dir}/staff-login-card.jpg`, type: "jpeg", quality: 80 });
  });
});