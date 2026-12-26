import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const [main, styles, html, architecture] = await Promise.all([
  readFile(new URL("../src/main.js", import.meta.url), "utf8"),
  readFile(new URL("../src/intelligence-architecture.css", import.meta.url), "utf8"),
  readFile(new URL("../index.html", import.meta.url), "utf8"),
  readFile(new URL("../src/modules/architecture-explorer.js", import.meta.url), "utf8"),
]);

test("LANEVANT remains an independent public brand", () => {
  assert.doesNotMatch([main, styles, html].join("\n"), /FORTISOMA/i);
  assert.match(main, /LANEVANT/);
  assert.match(html, /LANEVANT SYSTEMS — Cybersecurity for an AI-shaped world/);
});

test("navigation links resolve to real sections", () => {
  const nav = main.match(/<nav class="primary-nav"[\s\S]*?<\/nav>/)?.[0];
  assert.ok(nav);
  const targets = [...nav.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
  const ids = new Set([...main.matchAll(/id="([^"]+)"/g)].map((match) => match[1]));
  for (const target of targets) assert.ok(ids.has(target), `missing navigation target: #${target}`);
});

test("new experience uses an original architectural system composition", () => {
  assert.match(main, /CYBERSECURITY ARCHITECTURE \/ CONCEPTUAL/);
  assert.match(main, /EXTERNAL \/ UNTRUSTED ZONE/);
  assert.match(main, /PROTECTED DIGITAL ENVIRONMENT/);
  assert.match(main, /THREAT ACTIVITY/);
  assert.match(main, /ATTACK SURFACE/);
  assert.match(main, /SECURITY CONTROLS/);
  assert.match(main, /RESPONSE &amp; RECOVERY/);
  assert.match(main, /Three disciplines\.<br><em>One connected picture/);
  assert.match(main, /data-system-node="intelligence"/);
  assert.match(main, /data-system-node="engineering"/);
  assert.match(main, /data-system-node="resilience"/);
  assert.match(styles, /\.opening-layout\{[^}]*grid-template-columns/);
  assert.match(styles, /\.architecture-stage\{[^}]*display:grid/);
});

test("cybersecurity identity and technical domains are explicit", () => {
  assert.match(main, /Cybersecurity<br><em>for an AI-shaped world/);
  assert.match(main, /AN ILLUSTRATIVE DECISION FRAMEWORK/);
  assert.match(main, /NO CUSTOMER DATA, FINDINGS OR PERFORMANCE CLAIMS ARE REPRESENTED/);
  assert.match(main, /independent cybersecurity organisation/i);
  for (const term of [/Threat intelligence/, /Attack surface/, /vulnerability management/i, /zero trust/i, /incident response/i, /cyber resilience/i, /AI systems security/i, /prompt injection/i, /agent identity/i, /AI-enabled threat intelligence/i]) assert.match(main + architecture, term);
  assert.match(main, /AI-assisted cybersecurity is not the same as AI systems security/i);
  assert.match(main, /human oversight/i);
  assert.match(main, /not a deployed environment/i);
  assert.match(main, /not a sample client report, completed assessment or currently available LANEVANT deliverable/i);
});

test("discipline explorer is interactive and exposes selected state", () => {
  assert.match(main, /id="explorer-detail"/);
  assert.match(architecture, /addEventListener\("click"/);
  assert.match(architecture, /setAttribute\("aria-pressed"/);
});

test("capability index uses native accessible disclosures", () => {
  assert.match(main, /<details class="capability-entry">/);
  assert.match(main, /<summary><span class="capability-number">/);
  assert.match(main, /entry.addEventListener\("toggle"/);
});

test("mobile navigation is keyboard accessible and manages focus", () => {
  assert.match(main, /aria-expanded="false"/);
  assert.match(main, /event.key === "Escape"/);
  assert.match(main, /menuToggle.focus\(\)/);
  assert.match(main, /const mobileNavigation = window.matchMedia\("\(max-width: 820px\)"\)/);
  assert.match(main, /nav.inert = mobileNavigation.matches && !open/);
  assert.match(main, /mobileNavigation.addEventListener\("change"/);
  assert.match(main, /section.focus\(\{ preventScroll: true \}\)/);
});

test("motion-sensitive visitors receive reduced-motion treatment", () => {
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
});

test("research status does not imply unpublished work exists", () => {
  assert.match(main, /EDITORIAL FRAMEWORK IN DEVELOPMENT/);
  assert.match(main, /NO RESEARCH PAPERS OR INTELLIGENCE PRODUCTS ARE CURRENTLY PUBLISHED/);
});

test("contact status does not imply an operational enquiry channel", () => {
  assert.match(main, /FORMAL ENQUIRIES NOT YET OPEN/);
  assert.match(main, /does not currently accept or transmit enquiries/i);
  const contact = main.match(/<section class="closing-section"[\s\S]*?<\/section>/)?.[0];
  assert.ok(contact);
  assert.doesNotMatch(contact, /<form\b/i);
});

test("document retains language, search and social metadata", () => {
  assert.match(html, /<html lang="en-GB">/);
  assert.match(html, /name="description"/);
  assert.match(html, /property="og:title"/);
  assert.match(html, /name="twitter:card" content="summary"/);
});

test("LANEVANT has its own audience and engagement architecture", () => {
  assert.match(main, /id="who-we-help"/);
  assert.match(main, /AI-ENABLED PRODUCT TEAMS/);
  assert.match(main, /DIGITAL-FIRST ORGANISATIONS/);
  assert.match(main, /LEADERS &amp; SECURITY TEAMS/);
  assert.match(main, /id="engagement"/);
  assert.match(main, /Establish exposure/);
  assert.match(main, /Secure systems and AI/);
  assert.match(main, /Strengthen resilience/);
  assert.match(main, /not a published service catalogue/);
  assert.match(main, /FORMAL ENQUIRIES NOT YET OPEN/);
});

test("LANEVANT uses an editorial, architecture-led hero composition distinct from a split marketing hero", () => {
  assert.match(styles, /\.opening-layout\{display:grid;grid-template-columns:minmax\(0,1fr\)/);
  assert.match(styles, /\.opening-copy\{display:grid;grid-template-columns:minmax\(0,1\.15fr\)/);
  assert.match(styles, /\.opening-art\{width:100%;max-width:1120px/);
});


test("every architecture node has a centred label and a dedicated accessible popup", () => {
  const nodeIds = ["threat", "identity", "surface", "controls", "assets", "detection", "recovery"];
  for (const id of nodeIds) {
    assert.match(main, new RegExp('data-topology-node="' + id + '"'));
  }
  assert.match(main, /<text x="330" y="66" text-anchor="middle">THREAT ACTIVITY<\/text>/);
  assert.match(main, /<dialog class="topology-dialog" id="topology-detail"/);
  assert.match(main, /<svg class="topology"[^>]*role="group"/);
  assert.match(main, /role="button"[^>]*data-topology-node="threat"/);
  assert.match(main, /aria-labelledby="topology-detail-title"/);
  assert.match(architecture, /panel\.showModal\(\)/);
  assert.match(architecture, /panel\?\.addEventListener\("close", resetTopologyState\)/);
  assert.match(architecture, /event\.key === "Enter" \|\| event\.key === " "/);
  assert.match(styles, /\.topology-dialog::backdrop/);
});
