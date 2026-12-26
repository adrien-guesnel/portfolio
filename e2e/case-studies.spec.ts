import { expect, test } from "@playwright/test";

test("shows one case study at a time, by click and by keyboard", async ({ page }) => {
  await page.goto("/en");
  await expect(page.getByRole("tabpanel")).toHaveCount(1);
  await expect(page.getByRole("tabpanel", { name: /Loopaero/ })).toBeVisible();

  await page.getByRole("tab", { name: /Linkup/ }).click();
  await expect(page.getByRole("tabpanel", { name: /Linkup/ })).toBeVisible();
  await expect(page.getByRole("tabpanel")).toHaveCount(1);

  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("tab", { name: /TellDem/ })).toBeFocused();
  await expect(page.getByRole("tabpanel", { name: /TellDem/ })).toBeVisible();

  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("tab", { name: /Loopaero/ })).toBeFocused();
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("shows every case study", async ({ page }) => {
    await page.goto("/en");
    for (const company of ["loopaero", "bloom-care", "linkup", "telldem"]) {
      await expect(page.locator(`#panel-${company}`)).toBeVisible();
    }
  });
});
