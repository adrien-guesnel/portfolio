import { expect, test } from "@playwright/test";

test("the root redirects to French", async ({ page }) => {
  await page.goto("/");
  await page.waitForURL(/\/fr$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
});

test("switches between English and French", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("link", { name: "FR (Version française)" }).click();
  await page.waitForURL(/\/fr$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");

  await page.getByRole("link", { name: "EN (English version)" }).click();
  await page.waitForURL(/\/en$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("sends the language event before leaving, even when analytics never answers", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.assign(window, {
      plausible: (event: string, options: { props: { lang: string } }) =>
        sessionStorage.setItem("event", `${event}:${options.props.lang}`),
    });
  });
  await page.goto("/en");
  await page.getByRole("link", { name: "FR (Version française)" }).click();
  await page.waitForURL(/\/fr$/);
  expect(await page.evaluate(() => sessionStorage.getItem("event"))).toBe("Language Switched:fr");
});

test("unknown pages show the 404 page", async ({ page }) => {
  const response = await page.goto("/nowhere");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Page introuvable");
});
