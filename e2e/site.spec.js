import { test, expect } from "@playwright/test";

test("desktop page presents the independent LANEVANT intelligence architecture", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/LANEVANT SYSTEMS — Cybersecurity for an AI-shaped world/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Cybersecurity");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("AI-shaped world");
  await expect(page.locator("#ai-security")).toContainText("Security for AI systems.");
  await expect(page.locator("#ai-security")).toContainText("Intelligence-led cyber defence.");
  await expect(page.locator(".wordmark").first()).toContainText("LANEVANT");
  await expect(page.locator("body")).not.toContainText("FORTISOMA");
  await expect(page.getByText("CYBERSECURITY ARCHITECTURE / CONCEPTUAL")).toBeVisible();
  await expect(page.locator("#assurance")).toContainText("AN ILLUSTRATIVE DECISION FRAMEWORK");
  await expect(page.locator("#ai-security")).toContainText("AI-assisted cybersecurity is not the same as AI systems security.");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  for (const link of await nav.getByRole("link").all()) {
    const href = await link.getAttribute("href");
    if (href?.startsWith("#")) await expect(page.locator(href)).toHaveCount(1);
  }
});

test("skip link moves keyboard users directly to main content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main-content$/);
});

test("mobile navigation is inert when closed and restores focus on Escape", async ({ page }) => {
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

test("mobile navigation closes and moves focus to the selected section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.locator(".menu-toggle");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  const destination = page.locator("#disciplines");
  await toggle.click();
  await nav.getByRole("link", { name: "Disciplines" }).click();
  await expect(page).toHaveURL(/#disciplines$/);
  await expect(nav).toHaveJSProperty("inert", true);
  await expect(destination).toBeFocused();
});

test("navigation remains usable when viewport changes", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.locator(".menu-toggle");
  const nav = page.getByRole("navigation", { name: "Primary navigation" });
  await toggle.click();
  await page.setViewportSize({ width: 1024, height: 900 });
  await expect(nav).toHaveJSProperty("inert", false);
  await expect(nav.getByRole("link", { name: "System" })).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(nav).toHaveJSProperty("inert", true);
});

test("discipline explorer changes detail and selected state", async ({ page }) => {
  await page.goto("/");
  const engineering = page.getByRole("button", { name: /02 \/ STRENGTHEN Engineering/ });
  await engineering.click();
  await expect(engineering).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".intelligence-node")).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("#explorer-detail")).toContainText("Design protection into the system.");
  await page.getByRole("button", { name: /03 \/ ENDURE Resilience/ }).click();
  await expect(page.locator("#explorer-detail")).toContainText("Prepare systems to endure.");
});

test("capability disclosures expand and collapse", async ({ page }) => {
  await page.goto("/");
  const entry = page.locator(".capability-entry").first();
  await expect(entry).not.toHaveAttribute("open", "");
  await entry.locator("summary").click();
  await expect(entry).toHaveAttribute("open", "");
  await expect(entry).toContainText("AREA OF FOCUS");
  await entry.locator("summary").click();
  await expect(entry).not.toHaveAttribute("open", "");
});

test("public enquiry status is transparent and no contact form is implied", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: /Current status/ }).click();
  await expect(page.locator("#contact")).toContainText("does not currently accept or transmit enquiries");
  await expect(page.locator(".status-label")).toContainText("FORMAL ENQUIRIES NOT YET OPEN");
  await expect(page.locator("#contact form")).toHaveCount(0);
});

test("editorial status does not imply research products are already published", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#perspectives")).toContainText("NO RESEARCH PAPERS OR INTELLIGENCE PRODUCTS ARE CURRENTLY PUBLISHED");
});

test("key layouts do not create horizontal page overflow", async ({ page }) => {
  await page.goto("/");
  for (const width of [375, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({ viewport: window.innerWidth, document: document.documentElement.scrollWidth }));
    expect(dimensions.document, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
  }
});

test("reduced-motion preference removes transitions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const transition = await page.locator(".discipline-node").first().evaluate((element) => getComputedStyle(element).transitionDuration);
  expect(Number.parseFloat(transition)).toBeLessThanOrEqual(0.00001);
});

test("landmarks, headings and interactive controls have accessible names", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main")).toHaveCount(1);
  await expect(page.getByRole("navigation", { name: "Primary navigation" })).toHaveCount(1);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  const unnamed = await page.locator("button, a").evaluateAll((elements) => elements.filter((element) => {
    const label = element.getAttribute("aria-label") || element.getAttribute("title") || element.innerText;
    return !label || !label.trim();
  }).map((element) => element.outerHTML.slice(0, 160)));
  expect(unnamed).toEqual([]);
});

test("audience and engagement pathways explain intended customer journeys without overstating availability", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#who-we-help")).toContainText(/AI-enabled product teams/i);
  await expect(page.locator("#who-we-help")).toContainText(/Digital-first organisations/i);
  await expect(page.locator("#who-we-help")).toContainText(/Leaders & security teams/i);
  await expect(page.locator("#engagement")).toContainText("Establish exposure.");
  await expect(page.locator("#engagement")).toContainText("Secure systems and AI.");
  await expect(page.locator("#engagement")).toContainText("Strengthen resilience.");
  await expect(page.locator("#engagement")).toContainText("not a published service catalogue");
  await page.getByRole("link", { name: /Review intended engagement pathways/ }).click();
  await expect(page).toHaveURL(/#engagement$/);
});


test("all seven architecture boxes open their own accessible popup and restore focus", async ({ page }) => {
  await page.goto("/");
  const nodes = [
    ["threat", "Explore threat activity", "Threat activity"],
    ["identity", "Explore identity controls", "Identity & access"],
    ["surface", "Explore the attack surface", "Attack surface"],
    ["controls", "Explore security controls", "Security controls"],
    ["assets", "Explore protected assets", "Protected assets"],
    ["detection", "Explore security detection", "Security detection"],
    ["recovery", "Explore response and recovery", "Response & recovery"],
  ];
  const dialog = page.getByRole("dialog", { name: "Threat activity" });
  for (const [id, label, heading] of nodes) {
    const node = page.locator(`[data-topology-node="${id}"]`);
    await expect(node).toHaveAttribute("aria-haspopup", "dialog");
    await expect(node).not.toHaveAttribute("aria-pressed");
    await node.click();
    const popup = page.getByRole("dialog");
    await expect(popup).toBeVisible();
    await expect(popup.getByRole("heading", { name: heading })).toBeVisible();
    await expect(popup).toContainText("NOT A LIVE SECURITY SERVICE");
    await expect(node).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Escape");
    await expect(popup).not.toBeVisible();
    await expect(node).toBeFocused();
    await expect(node).toHaveAttribute("aria-expanded", "false");
  }
});

test("architecture popup closes by its close control and backdrop", async ({ page }) => {
  await page.goto("/");
  const node = page.locator('[data-topology-node="threat"]');
  await node.click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Close component details" }).click();
  await expect(dialog).not.toBeVisible();
  await expect(node).toBeFocused();
  await node.click();
  await page.mouse.click(5, 5);
  await expect(dialog).not.toBeVisible();
});


test("architecture popups work from the keyboard and move focus into the dialog", async ({ page }) => {
  await page.goto("/");
  const node = page.locator('[data-topology-node="threat"]');
  const dialog = page.getByRole("dialog");
  const close = dialog.getByRole("button", { name: "Close component details" });
  await node.focus();
  await page.keyboard.press("Enter");
  await expect(dialog).toBeVisible();
  await expect(close).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(node).toBeFocused();
  await page.keyboard.press("Space");
  await expect(dialog).toBeVisible();
  await close.click();
  await expect(dialog).not.toBeVisible();
  await expect(node).toBeFocused();
});

test("architecture diagram controls expose individual accessible names", async ({ page }) => {
  await page.goto("/");
  const labels = [
    "Explore threat activity",
    "Explore identity controls",
    "Explore the attack surface",
    "Explore security controls",
    "Explore protected assets",
    "Explore security detection",
    "Explore response and recovery",
  ];
  for (const label of labels) {
    const control = page.getByRole("button", { name: label, exact: true });
    await expect(control).toHaveCount(1);
    await expect(control).toHaveAttribute("tabindex", "0");
  }
});

test("architecture modal keeps keyboard focus inside while open", async ({ page }) => {
  await page.goto("/");
  const node = page.locator('[data-topology-node="threat"]');
  const dialog = page.getByRole("dialog");
  const close = dialog.getByRole("button", { name: "Close component details" });
  await node.focus();
  await page.keyboard.press("Enter");
  await expect(dialog).toBeVisible();
  await expect(close).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(close).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect(node).toBeFocused();
});
