import { expect, test } from "@playwright/test";

const SECTIONS = [
  { name: "Approach", hash: "#approach" },
  { name: "Work", hash: "#case-studies" },
  { name: "Experience", hash: "#experience" },
  { name: "Expertise", hash: "#expertise" },
  { name: "Contact", hash: "#contact" },
];

test("menu links reach their section", async ({ page }) => {
  await page.goto("/en");
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  for (const section of SECTIONS) {
    await nav.getByRole("link", { name: section.name }).click();
    await page.waitForURL(new RegExp(`/en${section.hash}$`));
    await expect(page.locator(section.hash)).toBeInViewport();
  }
});

test("the mobile menu opens, closes on Escape and reaches a section", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/en");

  const summary = page.locator("#menu > summary");
  const link = page.locator("#menu").getByRole("link", { name: "Experience" });
  await summary.click();
  await expect(link).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(link).toBeHidden();
  await expect(summary).toBeFocused();

  await summary.click();
  await link.click();
  await page.waitForURL(/\/en#experience$/);
  await expect(link).toBeHidden();
});

test("the skip link moves focus to the main content", async ({ page }) => {
  await page.goto("/en");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to main content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#main-content")).toBeFocused();
});

for (const width of [320, 390, 490, 565, 768, 820, 1001, 1280]) {
  test(`never scrolls sideways at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    for (const locale of ["fr", "en"]) {
      await page.goto(`/${locale}`);
      const overflowing = await page.evaluate(() =>
        [...document.querySelectorAll("a, button, h1, h2, h3, p, dd, dt, li")]
          .filter((element) => !element.closest(".sr-only, .skip"))
          .filter((element) => {
            const { left, right, width } = element.getBoundingClientRect();
            return width > 0 && (left < -1 || right > innerWidth + 1);
          })
          .map((element) => element.textContent?.trim().slice(0, 40)),
      );
      expect(overflowing).toEqual([]);

      const headerGaps = await page.evaluate(() =>
        [...document.querySelectorAll(".header nav > *")]
          .map((element) => element.getBoundingClientRect())
          .filter((box) => box.width > 0)
          .map((box, i, boxes) => (i === 0 ? 0 : box.left - boxes[i - 1].right)),
      );
      expect(Math.min(...headerGaps)).toBeGreaterThanOrEqual(0);
    }
  });
}

test("a link focused before its reveal is visible", async ({ page }) => {
  await page.goto("/en");
  const item = page.locator(".articles li").last();
  await expect(item).toHaveCSS("opacity", "0");
  await item.getByRole("link").evaluate((link) => link.focus({ preventScroll: true }));
  await expect(item).toHaveCSS("opacity", "1");
});
