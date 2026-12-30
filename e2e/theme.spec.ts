import { expect, test } from "@playwright/test";

const LIGHT = "rgb(255, 255, 255)";
const DARK = "rgb(8, 9, 10)";

test("follows the system, then remembers the choice", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en");
  const body = page.locator("body");
  const toggle = page.getByRole("button", { name: "Dark theme" });
  await expect(body).toHaveCSS("background-color", LIGHT);
  await expect(toggle).toHaveAttribute("aria-pressed", "false");

  await toggle.click();
  await expect(body).toHaveCSS("background-color", DARK);
  await expect(toggle).toHaveAttribute("aria-pressed", "true");

  await page.reload();
  await expect(body).toHaveCSS("background-color", DARK);
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  for (const meta of await page.locator('meta[name="theme-color"]').all()) {
    await expect(meta).toHaveAttribute("content", "#08090a");
  }
});

test("shows the portrait of the theme and loads only that one", async ({ page }) => {
  const portraits: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("portrait-")) {
      portraits.push(request.url());
    }
  });
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en", { waitUntil: "networkidle" });
  await expect(page.locator("img.on-light")).toBeVisible();
  await expect(page.locator("img.on-dark")).toBeHidden();
  expect(portraits).toHaveLength(1);

  await page.getByRole("button", { name: "Dark theme" }).click();
  await expect(page.locator("img.on-light")).toBeHidden();
  await expect(page.locator("img.on-dark")).toBeVisible();
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false, colorScheme: "dark" });

  test("follows the system theme", async ({ page }) => {
    await page.goto("/en");
    await expect(page.locator("body")).toHaveCSS("background-color", DARK);
    await expect(page.locator("img.on-dark")).toBeVisible();
  });
});
