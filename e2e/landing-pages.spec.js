import { test, expect } from "@playwright/test";

const landingPages = [
  {
    route: "/security-posture/",
    heading: "Know where you stand.",
    action: "Frame your security review",
    target: "#posture-check",
  },
  {
    route: "/ai-systems-security/",
    heading: "Your AI is a system.",
    action: "Explore the AI system map",
    target: "#system-map",
  },
  {
    route: "/cyber-resilience/",
    heading: "When disruption happens,",
    action: "Challenge your assumptions",
    target: "#resilience-check",
  },
];

for (const landing of landingPages) {
  test(`${landing.route} presents its own audience journey and private reflection`, async ({ page }) => {
    await page.goto(landing.route);
    await expect(page).toHaveTitle(/LANEVANT SYSTEMS/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(landing.heading);

    const primaryAction = page.getByRole("link", { name: new RegExp(landing.action) });
    await expect(primaryAction).toHaveAttribute("href", landing.target);
    await primaryAction.click();
    await expect(page).toHaveURL(new RegExp(`${landing.target}$`));

    const checklist = page.locator("[data-checklist]");
    const checkboxes = checklist.getByRole("checkbox");
    const initialResult = await checklist.locator(".check-result").textContent();
    await expect(checkboxes).toHaveCount(5);
    await checkboxes.nth(0).check();
    await checkboxes.nth(1).check();
    await expect(checklist.locator(".check-result")).toContainText("2 of 5 statements selected");

    await checklist.getByRole("button", { name: "Reset selections" }).click();
    await expect(checkboxes.nth(0)).not.toBeChecked();
    await expect(checklist.locator(".check-result")).toHaveText(initialResult);
    await expect(checkboxes.nth(0)).toBeFocused();
  });

  test(`${landing.route} exposes visible keyboard focus for reflection controls`, async ({ page }) => {
    await page.goto(landing.route);
    const checkbox = page.locator("[data-checklist] input[type=checkbox]").first();
    const label = checkbox.locator("xpath=..");
    await checkbox.focus();
    await expect(checkbox).toBeFocused();
    await expect.poll(() => label.evaluate((node) => getComputedStyle(node).outlineStyle)).toBe("solid");
    await page.keyboard.press("Space");
    await expect(checkbox).toBeChecked();
  });
}

test("corporate engagement pathways open their matching landing pages", async ({ page }) => {
  const routes = [
    ["Explore security posture", "/security-posture/"],
    ["Explore AI systems security", "/ai-systems-security/"],
    ["Explore cyber resilience", "/cyber-resilience/"],
  ];

  for (const [label, route] of routes) {
    await page.goto("/");
    await page.getByRole("link", { name: new RegExp(label) }).click();
    await expect(page).toHaveURL(new URL(route, page.url()).toString());
  }
});

test("landing page layouts avoid horizontal overflow at common viewport widths", async ({ page }) => {
  for (const landing of landingPages) {
    await page.goto(landing.route);
    for (const width of [375, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const dimensions = await page.evaluate(() => ({
        viewport: window.innerWidth,
        document: document.documentElement.scrollWidth,
      }));
      expect(dimensions.document, `${landing.route} overflows at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    }
  }
});

test("specialist pages provide a clear route back to the central engagement pathways", async ({ page }) => {
  for (const landing of landingPages) {
    await page.goto(landing.route);
    const pathwayLink = page.getByRole("link", { name: "Review intended engagement pathways" });
    await expect(pathwayLink).toHaveAttribute("href", "../#engagement");
    await pathwayLink.click();
    await expect(page).toHaveURL(/\/#engagement$/);
    await expect(page.getByRole("heading", { name: /Start with the question/i })).toBeVisible();
  }
});


test("specialist pages expose a keyboard-operable skip link to the main landmark", async ({ page }) => {
  for (const landing of landingPages) {
    await page.goto(landing.route);
    const skipLink = page.getByRole("link", { name: "Skip to content" });
    await expect(skipLink).toHaveAttribute("href", "#main");
    await page.keyboard.press("Tab");
    await expect(skipLink).toBeFocused();
    await expect.poll(() => skipLink.evaluate((node) => getComputedStyle(node).outlineStyle)).toBe("solid");
    const expectedUrl = new URL("#main", page.url()).toString();
    await skipLink.press("Enter");
    await expect(page).toHaveURL(expectedUrl);
  }
});
