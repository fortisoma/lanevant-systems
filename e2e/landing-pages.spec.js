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
    await expect(page.getByRole("link", { name: new RegExp(landing.action) })).toHaveAttribute("href", landing.target);

    await page.getByRole("link", { name: new RegExp(landing.action) }).click();
    await expect(page).toHaveURL(new RegExp(`${landing.target}import { test, expect } from "@playwright/test";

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
    await expect(page.getByRole("link", { name: new RegExp(landing.action) })).toHaveAttribute("href", landing.target);

    await page.getByRole("link", { name: new RegExp(landing.action) }).click();
    await expect(page).toHaveURL(new RegExp(`${landing.target}import { test, expect } from "@playwright/test";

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
    await expect(page.getByRole("link", { name: new RegExp(landing.action) })).toHaveAttribute("href", landing.target);

    await page.getByRole("link", { name: new RegExp(landing.action) }).click();
    await expect(page).toHaveURL(new RegExp(`${landing.target}import { test, expect } from "@playwright/test";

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
    await expect(page.getByRole("link", { name: new RegExp(landing.action) })).toHaveAttribute("href", landing.target);

));

    const checklist = page.locator("[data-checklist]");
    const checkboxes = checklist.getByRole("checkbox");
    await expect(checkboxes).toHaveCount(5);
    await checkboxes.nth(0).check();
    await checkboxes.nth(1).check();
    await expect(checklist.locator(".check-result")).toContainText("2 of 5 statements selected");

    await checklist.getByRole("button", { name: "Reset selections" }).click();
    await expect(checkboxes.nth(0)).not.toBeChecked();
    await expect(checklist.locator(".check-result")).toContainText("Select the statements");
  });
}

test("corporate engagement pathways open their matching landing pages", async ({ page }) => {
  await page.goto("/");
  const routes = [
    ["Explore security posture", "/security-posture/"],
    ["Explore AI systems security", "/ai-systems-security/"],
    ["Explore cyber resilience", "/cyber-resilience/"],
  ];

  for (const [label, route] of routes) {
    await page.goto("/");
    await page.getByRole("link", { name: new RegExp(label) }).click();
    await expect(page).toHaveURL(new RegExp(`${route.replaceAll("/", "\\/")}$`));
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
