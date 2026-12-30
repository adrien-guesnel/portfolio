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

test("leaves the browser shortcuts alone on a tab", async ({ page }) => {
  await page.goto("/en");
  const tab = page.getByRole("tab", { name: /Linkup/ });
  await tab.click();
  for (const modifier of ["altKey", "ctrlKey", "metaKey", "shiftKey"]) {
    const prevented = await tab.evaluate((element, key) => {
      const init = { key: "ArrowLeft", bubbles: true, cancelable: true, [key]: true };
      return !element.dispatchEvent(new KeyboardEvent("keydown", init));
    }, modifier);
    expect(prevented).toBe(false);
  }
  await expect(tab).toHaveAttribute("aria-selected", "true");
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
