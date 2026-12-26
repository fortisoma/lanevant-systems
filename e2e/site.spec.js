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

test("skip link moves keyboard users directly to main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
});

test("mobile navigation is inert when closed and restores keyboard focus on Escape", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const toggle = page.locator(".menu-toggle");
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

test("mobile navigation closes and moves focus to the section destination", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const toggle = page.locator(".menu-toggle");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  const destination = page.locator("#capabilities");
  await toggle.click();
  await nav.getByRole("link", { name: "Capabilities" }).click();

  await expect(page).toHaveURL(/#capabilities$/);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(nav).toHaveJSProperty("inert", true);
  await expect(destination).toBeFocused();
});

test("navigation remains usable when viewport changes between mobile and desktop", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const toggle = page.locator(".menu-toggle");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  await toggle.click();
  await expect(nav).toHaveJSProperty("inert", false);

  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(nav).toHaveJSProperty("inert", false);
  await expect(nav.getByRole("link", { name: "Capabilities" })).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(nav).toHaveJSProperty("inert", true);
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

test("capability dialog closes with Escape and restores focus", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: /Threat intelligence/ });
  await trigger.click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(trigger).toBeFocused();
});

test("capability dialog closes when its backdrop is selected", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Security assessment/ }).click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.mouse.click(4, 4);
  await expect(dialog).not.toBeVisible();
});

test("native FAQ disclosures expand and collapse with keyboard input", async ({ page }) => {
  await page.goto("/");
  const question = page.getByText("Is LANEVANT currently accepting formal engagements?");
  const disclosure = question.locator("xpath=..");

  await expect(disclosure).not.toHaveAttribute("open", "");
  await question.focus();
  await page.keyboard.press("Enter");
  await expect(disclosure).toHaveAttribute("open", "");
  await expect(disclosure).toContainText("does not currently accept or transmit enquiries");
  await page.keyboard.press("Enter");
  await expect(disclosure).not.toHaveAttribute("open", "");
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

test("landmarks, heading hierarchy and interactive controls have accessible names", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main")).toHaveCount(1);
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);

  const unnamedControls = await page.locator("button, a").evaluateAll((elements) =>
    elements.filter((element) => {
      const label = element.getAttribute("aria-label") || element.getAttribute("title") || element.innerText;
      return !label || !label.trim();
    }).map((element) => element.outerHTML.slice(0, 180))
  );
  expect(unnamedControls).toEqual([]);
});


test("capability cards render their title and summary as distinct readable blocks", async ({ page }) => {
  await page.goto("/");
  const card = page.getByRole("button", { name: /Cybersecurity strategy/ });
  const title = card.locator(".capability-title");
  const summary = card.locator(".capability-summary");
  await expect(title).toBeVisible();
  await expect(summary).toBeVisible();
  await expect(title).toHaveCSS("display", "block");
  await expect(summary).toHaveCSS("display", "block");
  await expect(title).toHaveCSS("font-size", "19px");
});


test("primary contact call to action does not imply a live enquiry channel", async ({ page }) => {
  await page.goto("/");
  const cta = page.getByRole("link", { name: /Enquiry status/ });
  await expect(cta).toHaveAttribute("href", "#contact");
  await cta.click();
  await expect(page.getByRole("status")).toHaveText("Formal enquiries opening soon");
  await expect(page.locator("#contact")).toContainText("does not currently accept or transmit enquiries");
});


test("light-surface text meets WCAG AA contrast thresholds", async ({ page }) => {
  await page.goto("/");
  const selectors = [
    [".dark-kicker", 4.5],
    [".dark-kicker span:first-child", 4.5],
    [".intro-note", 4.5],
    [".intro-aside > span", 4.5],
    [".statement em", 3],
    ["#sectors .sector-row > span:nth-of-type(2)", 4.5],
    ["#sectors .sector-detail summary", 4.5],
    ["#questions .questions-intro", 4.5],
    ["#questions .question-item p", 4.5],
    ["#contact .contact-content > p", 4.5],
    ["#readiness .readiness-intro > p", 4.5],
    ["#readiness .readiness-note", 4.5],
    ["#readiness .readiness-question label", 4.5],
    ["#readiness .readiness-disclaimer", 4.5],
    ["#readiness .readiness-question legend span", 4.5],

  ];

  const results = await page.evaluate((checks) => {
    const luminance = (color) => {
      const [r, g, b] = color.match(/[\d.]+/g).slice(0, 3).map(Number).map((value) => {
        const channel = value / 255;
        return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };

    return checks.flatMap(([selector, minimum]) =>
      [...document.querySelectorAll(selector)].map((element) => {
        const surface = element.closest(".section-light");
        const foreground = getComputedStyle(element).color;
        const background = getComputedStyle(surface).backgroundColor;
        const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
        const contrast = (values[0] + 0.05) / (values[1] + 0.05);
        return { selector, foreground, background, contrast, minimum };
      })
    );
  }, selectors);

  expect(results.length).toBeGreaterThan(0);
  for (const result of results) {
    expect(result.contrast, `${result.selector}: ${result.foreground} on ${result.background}`)
      .toBeGreaterThanOrEqual(result.minimum);
  }
});


test("interactive architecture explorer updates its explanation and selected state", async ({ page }) => {
  await page.goto("/");
  const engineering = page.getByRole("button", { name: /02 \/ STRENGTHEN Engineering/ });
  await engineering.click();
  await expect(engineering).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".explorer-node-intelligence")).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".explorer-detail")).toContainText("Design protection into the system.");
  await page.getByRole("button", { name: /03 \/ ENDURE Resilience/ }).click();
  await expect(page.locator(".explorer-detail")).toContainText("Prepare systems to endure.");
});

test("resilience self-check validates answers and calculates a local reflection", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Review my responses" }).click();
  const formValidity = await page.locator("#readiness-form").evaluate((form) => form.checkValidity());
  expect(formValidity).toBe(false);
  await expect(page.locator("#readiness-form")).toContainText("Can you identify the systems and services");
  await page.locator('input[name="visibility"][value="2"]').check();
  await page.locator('input[name="access"][value="2"]').check();
  await page.locator('input[name="recovery"][value="2"]').check();
  await page.locator('input[name="assurance"][value="2"]').check();
  await page.getByRole("button", { name: /Review my responses/ }).click();
  await expect(page.locator("#readiness-result")).toBeVisible();
  await expect(page.locator("#readiness-result")).toContainText("Established practices to keep testing");
  await page.getByRole("button", { name: "Review answers again" }).click();
  await expect(page.locator("#readiness-result")).toBeHidden();
});


test("tablet navigation uses the accessible menu before links become crowded", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto("/");
  const toggle = page.locator(".menu-toggle");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  await expect(toggle).toBeVisible();
  await expect(nav).toHaveJSProperty("inert", true);
  await toggle.click();
  await expect(nav.getByRole("link", { name: "Architecture" })).toBeVisible();
  await expect(nav.getByRole("link", { name: "Self-check" })).toBeVisible();
});
