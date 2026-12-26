import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [main, styles, html, architecture, readiness] = await Promise.all([
  readFile(new URL("../src/main.js", import.meta.url), "utf8"),
  readFile(new URL("../src/style.css", import.meta.url), "utf8"),
  readFile(new URL("../index.html", import.meta.url), "utf8"),
  readFile(new URL("../src/modules/architecture-explorer.js", import.meta.url), "utf8"),
  readFile(new URL("../src/modules/readiness-check.js", import.meta.url), "utf8"),
]);

test("public brand remains independent of parent-group branding", () => {
  const publicSource = [main, styles, html].join("\n");
  assert.doesNotMatch(publicSource, /FORTISOMA/i);
  assert.match(main, /brand-word">LANEVANT/);
});

test("primary navigation targets sections that exist", () => {
  const nav = main.match(/<nav class="nav"[\s\S]*?<\/nav>/)?.[0];
  assert.ok(nav, "primary navigation should exist");
  const targets = [...nav.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  const ids = new Set([...main.matchAll(/id="([^"]+)"/g)].map((match) => match[1]));
  for (const target of targets) assert.ok(ids.has(target), `missing navigation target: #${target}`);
});

test("capability interaction has an accessible dialog contract", () => {
  assert.match(main, /<dialog[^>]*aria-labelledby="capability-dialog-title"/);
  assert.match(main, /<h2 id="capability-dialog-title">/);
  assert.match(main, /capabilityDialog\.showModal\(\)/);
  assert.match(main, /capabilityDialogClose\?\.addEventListener/);
});

test("mobile navigation exposes state and supports Escape", () => {
  assert.match(main, /aria-expanded="false"/);
  assert.match(main, /event\.key === "Escape"/);
  assert.match(main, /menuToggle\.focus\(\)/);
});

test("motion-sensitive visitors receive reduced-motion treatment", () => {
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
});

test("research status does not imply unpublished work exists", () => {
  assert.match(main, /Editorial framework in development/);
  assert.match(main, /No research papers or intelligence products are currently published/);
});

test("contact status does not imply an operational enquiry channel", () => {
  assert.match(main, /Formal enquiries opening soon/);
  assert.match(main, /does not currently accept or transmit enquiries/i);
  const contact = main.match(/<section class="contact[\s\S]*?<\/section>/)?.[0];
  assert.ok(contact, "contact section should exist");
  assert.doesNotMatch(contact, /<form\b/i, "contact section must not imply a live enquiry form");
});

test("research section follows sectors and precedes operating principles", () => {
  const sectors = main.indexOf('id="sectors"');
  const research = main.indexOf('id="perspectives"');
  const principles = main.indexOf('id="principles"');
  assert.ok(sectors >= 0 && research > sectors && principles > research);
});

test("document includes core search and language metadata", () => {
  assert.match(html, /<html lang="en-GB">/);
  assert.match(html, /name="description"/);
  assert.match(html, /property="og:title"/);
  assert.match(html, /name="twitter:card" content="summary"/);
  assert.doesNotMatch(html, /name="twitter:card" content="summary_large_image"/);
});

test("closed mobile navigation is removed from keyboard interaction", () => {
  assert.match(main, /const mobileNavigation = window\.matchMedia\("\(max-width: 820px\)"\)/);
  assert.match(main, /nav\.inert = mobileNavigation\.matches && !open/);
  assert.match(main, /if \(nav\) nav\.inert = mobileNavigation\.matches/);
  assert.match(main, /mobileNavigation\.addEventListener\("change"/);
  assert.match(main, /setNavigationOpen\(false, \{ restoreFocus: true \}\)/);
  assert.match(main, /if \(open\) nav\.querySelector\("a"\)\?\.focus\(\)/);
});

test("capability card typography targets the actual rendered title and summary elements", () => {
  assert.match(styles, /\.capability-card \.capability-title\{display:block/);
  assert.match(styles, /\.capability-card \.capability-summary\{display:block/);
  assert.doesNotMatch(styles, /\.capability-card h3|\.capability-card p/);
});

test("contact navigation uses status language while enquiries are not live", () => {
  assert.match(main, /Enquiry status/);
  assert.doesNotMatch(main, /Start a conversation/);
  assert.match(main, /does not currently accept or transmit enquiries/);
});


test("interactive architecture explorer is discoverable and keyboard-operable", () => {
  assert.match(main, /id="architecture"/);
  assert.match(main, /data-system-node="intelligence"[^>]*aria-pressed="true"/);
  assert.match(main, /data-system-node="engineering"[^>]*aria-pressed="false"/);
  assert.match(main, /data-system-node="resilience"[^>]*aria-pressed="false"/);
  assert.match(architecture, /addEventListener\("click"/);
  assert.match(architecture, /setAttribute\("aria-pressed"/);
});

test("resilience reflection is local-only and clearly not a formal assessment", () => {
  assert.match(main, /id="readiness-form"/);
  assert.match(main, /Nothing is submitted, stored or transmitted/);
  assert.match(main, /not a security assessment, audit, certification/);
  assert.match(readiness, /new FormData\(readinessForm\)/);
  assert.doesNotMatch(readiness, /fetch\(|localStorage|sessionStorage|XMLHttpRequest/);
  assert.match(readiness, /NOT A SECURITY RATING/);
});

test("feature initialisers are separated into dedicated modules", () => {
  assert.match(main, /from "\.\/modules\/architecture-explorer\.js"/);
  assert.match(main, /from "\.\/modules\/readiness-check\.js"/);
  assert.match(main, /initArchitectureExplorer\(\)/);
  assert.match(main, /initReadinessCheck\(\)/);
});
