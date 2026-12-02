import { defineConfig, devices } from "@playwright/test";

/**
 * VetFlow screenshot capture config.
 *
 * - Screenshots are written to a timestamped folder inside each group
 *   (e.g. playwright/landing/10-41PM - 12Dec2026/landing-home.jpg).
 * - The UI dev server must be running on http://localhost:3000
 *   (start it with: cd vetflow_ui && npm run dev).
 * - Generated timestamp folders are gitignored; the spec files are committed.
 */
export default defineConfig({
  testDir: ".",
  testMatch: "**/*.spec.ts",
  fullyParallel: false,
  retries: 0,
  reporter: [["list"]],
  outputDir: "./results/.pw-tmp",
  use: {
    baseURL: process.env.VETFLOW_BASE_URL || "http://localhost:3000",
    trace: "off",
    screenshot: "off",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});