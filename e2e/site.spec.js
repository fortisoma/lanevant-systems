import { test, expect } from "@playwright/test";

test("desktop page exposes the standalone LANEVANT experience", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/LANEVANT — Precision\. Intelligence\. Resilience\./);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Clarity in the");
  await expect(page.locator(".brand-word").first()).toContainText("LANEVANT");
  await expect(page.locator("body")).not.toContainText("FORTISOMA");

  const navLinks = page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link");
  const count = await navLinks.count();
  for (let index = 0; index < count; index += 1) {
    const href = await navLinks.nth(index).getAttribute("href");
    if (href?.startsWith("#")) {
      await expect(page.locator(href)).toHaveCount(1);
    }
  }
});

test("mobile navigation is inert when closed and restores keyboard focus on Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const toggle = page.getByRole("button", { name: "Open navigation" });
  const nav = page.getByRole("navigation", { name: "Primary navigation" });

  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(nav).toHaveJSProperty("inert", true);

  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(nav).toHaveJSProperty("inert", false);
  await expect(nav.getByRole("link").first()).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(nav).toHaveJSProperty("inert", true);
  await expect(toggle).toBeFocused();
});

test("capability details open accessibly and return focus to the trigger", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: /Cybersecurity strategy/ });
  await trigger.click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "Cybersecurity strategy" })).toBeVisible();
  await expect(dialog.getByText(/not a representation that a particular service/)).toBeVisible();

  await dialog.getByRole("button", { name: "Close capability details" }).click();
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("key layouts do not create horizontal page overflow", async ({ page }) => {
  await page.goto("/");
  for (const width of [375, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({
      viewport: window.innerWidth,
      document: document.documentElement.scrollWidth,
    }));
    expect(dimensions.document, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test("reduced-motion preference removes reveal delays and motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const revealState = await page.locator(".reveal").first().evaluate((element) => ({
    opacity: getComputedStyle(element).opacity,
    transform: getComputedStyle(element).transform,
  }));
  expect(revealState.opacity).toBe("1");
  expect(revealState.transform).toBe("none");
});
