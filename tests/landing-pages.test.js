import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const pages = ["security-posture", "ai-systems-security", "cyber-resilience"];
const documents = await Promise.all(pages.map(async (page) => [
  page,
  await readFile(new URL(`../${page}/index.html`, import.meta.url), "utf8"),
]));
const stylesheet = await readFile(new URL("../src/landing-pages.css", import.meta.url), "utf8");
const corporatePage = await readFile(new URL("../src/main.js", import.meta.url), "utf8");
const script = await readFile(new URL("../src/landing-pages.js", import.meta.url), "utf8");
const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const robots = await readFile(new URL("../public/robots.txt", import.meta.url), "utf8");
const enquiryGate = await readFile(new URL("../docs/enquiry-intake-readiness.md", import.meta.url), "utf8");
const routingArchitecture = await readFile(new URL("../docs/meridian-acquira-enquiry-routing.md", import.meta.url), "utf8");
const eventContract = await readFile(new URL("../docs/enquiry-event-contract-draft.md", import.meta.url), "utf8");
const readme = await readFile(new URL("../README.md", import.meta.url), "utf8");

test("three landing pages have distinct audience, problem and primary action", () => {
  const content = Object.fromEntries(documents);
  assert.match(content["security-posture"], /FOR LEADERS RESPONSIBLE FOR DIGITAL RISK/);
  assert.match(content["security-posture"], /Frame your security review/);
  assert.match(content["security-posture"], /class="posture-visual" role="img"/);
  assert.match(content["ai-systems-security"], /FOR AI PRODUCT, PLATFORM &amp; SECURITY TEAMS/);
  assert.match(content["ai-systems-security"], /Explore the AI system map/);
  assert.match(content["cyber-resilience"], /FOR TECHNOLOGY, OPERATIONS &amp; RISK LEADERS/);
  assert.match(content["cyber-resilience"], /Challenge your assumptions/);
  assert.notEqual(content["security-posture"].match(/<h1>(.*?)<\/h1>/)?.[1], content["ai-systems-security"].match(/<h1>(.*?)<\/h1>/)?.[1]);
  assert.notEqual(content["ai-systems-security"].match(/<h1>(.*?)<\/h1>/)?.[1], content["cyber-resilience"].match(/<h1>(.*?)<\/h1>/)?.[1]);
});

test("each landing page has independent metadata, canonical route and LANEVANT identity", () => {
  for (const [page, html] of documents) {
    assert.match(html, /<html lang="en-GB"/);
    assert.match(html, /LANEVANT SYSTEMS/);
    assert.equal((html.match(/class="wordmark-symbol" aria-hidden="true"/g) || []).length, 2, `${page} header and footer must use the same LV mark`);
    assert.match(html, /family=DM\+Mono/);
    assert.match(html, /name="description"/);
    assert.match(html, /property="og:title"/);
    assert.match(html, /property="og:url"/);
    assert.match(html, /name="twitter:card" content="summary"/);
    assert.match(html, new RegExp(`canonical" href="https://fortisoma\\.github\\.io/lanevant-systems/${page}/`));
    assert.match(html, /href="\.\.\//);
  }
});

test("educational checklists are client-side and never collect or transmit responses", () => {
  for (const [, html] of documents) {
    assert.match(html, /data-checklist/);
    assert.match(html, /aria-live="polite"/);
    assert.doesNotMatch(html, /<form\b|action=|method=|type="email"|name="email"/i);
    assert.match(html, /never transmitted|not submitted or stored|not transmitted/i);
  }
  assert.match(script, /addEventListener\("change"/);
  assert.match(script, /data-reset/);
  const securityPage = documents.find(([page]) => page === "security-posture")[1];
  assert.match(securityPage, /remain visible only while this page is open/);
  assert.match(securityPage, /not transmitted or stored/);
  assert.doesNotMatch(script, /fetch\(|localStorage|sessionStorage|XMLHttpRequest|sendBeacon/);
});

test("public claims remain bounded and do not imply current service availability", () => {
  for (const [, html] of documents) {
    assert.match(html, /not a live|not a completed assessment|not a live AI security service|not a live incident-response/i);
    assert.match(html, /certification|certifications/);
  }
});

test("landing page mastheads share the corporate LANEVANT identity", () => {
  assert.match(stylesheet, /\.lp-header\{height:82px/);
  assert.match(stylesheet, /\.wordmark-symbol i:nth-child\(2\)/);
  assert.match(stylesheet, /--lp-mono:"DM Mono",monospace/);
  assert.match(stylesheet, /rgba\(8,13,21,.96\)/);
});

test("landing page styles provide responsive and reduced-motion treatments", () => {
  assert.match(stylesheet, /@media\(max-width:700px\)/);
  assert.match(stylesheet, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(stylesheet, /:focus-visible/);
  assert.match(stylesheet, /\.lp-footer a:focus-visible/);
  assert.match(stylesheet, /\.skip-link:focus-visible/);
  assert.match(stylesheet, /\.checklist label:focus-within/);
  assert.match(stylesheet, /\.posture-visual/);
  assert.match(stylesheet, /\.ai-hero-art/);
  assert.match(stylesheet, /\.resilience-visual/);
  assert.match(stylesheet, /@media\(prefers-reduced-motion:reduce\)/);
  assert.match(stylesheet, /animation:none/);
  assert.match(stylesheet, /\.posture-visual::before/);
  assert.match(stylesheet, /\.ai-hero-art::before/);
  assert.match(stylesheet, /\.resilience-visual::before/);
  assert.match(stylesheet, /@keyframes posture-breathe/);
  assert.match(stylesheet, /@keyframes resilience-orbit/);
  assert.match(stylesheet, /prefers-reduced-motion:reduce/);
});

test("corporate engagement pathways link to their focused landing pages", () => {
  assert.match(corporatePage, /href="\.\/security-posture\//);
  assert.match(corporatePage, /href="\.\/ai-systems-security\//);
  assert.match(corporatePage, /href="\.\/cyber-resilience\//);
});

test("specialist journeys return visitors to the central engagement pathways", () => {
  for (const [page, html] of documents) {
    assert.match(html, /href="\.\.\/#engagement">Review intended engagement pathways/);
  }
});

test("specialist pages have one primary heading, unique IDs and valid in-page destinations", () => {
  for (const [page, html] of documents) {
    assert.equal((html.match(/<h1\b/g) || []).length, 1, `${page} must expose exactly one primary heading`);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    assert.equal(new Set(ids).size, ids.length, `${page} must not contain duplicate IDs`);
    const idSet = new Set(ids);
    const fragments = [...html.matchAll(/href="#([^"]+)"/g)].map((match) => match[1]);
    for (const fragment of fragments) {
      assert.ok(idSet.has(fragment), `${page} links to missing in-page destination #${fragment}`);
    }
  }
});

test("sitemap and robots declarations cover the corporate page and all specialist routes", () => {
  const base = "https://fortisoma.github.io/lanevant-systems/";
  const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const expected = [base, ...pages.map((page) => `${base}${page}/`)];
  assert.deepEqual(sitemapUrls, expected);
  assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
  assert.match(robots, new RegExp(`^Sitemap: ${base.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}sitemap\\.xml$`, "m"));
});


test("enquiry intake remains gated behind explicit approval and security controls", () => {
  assert.match(enquiryGate, /Status:\*\* Proposed engineering gate; not an approval to collect personal data/);
  assert.match(enquiryGate, /Do not add a live name\/email form/);
  assert.match(enquiryGate, /Accountable owner/);
  assert.match(enquiryGate, /Destination/);
  assert.match(enquiryGate, /Privacy notice/);
  assert.match(enquiryGate, /Retention/);
  assert.match(enquiryGate, /Server-side validation/);
  assert.match(enquiryGate, /rate limiting/);
  assert.match(enquiryGate, /No secrets or provider credentials in browser code/);
  assert.match(enquiryGate, /The form remains \*\*disabled\*\*/);
});


test("proposed enquiry routing preserves ACQUIRA and MERIDIAN ownership without implying an active integration", () => {
  assert.match(routingArchitecture, /Status:\*\* Proposed target architecture/);
  assert.match(routingArchitecture, /\*\*ACQUIRA\*\* owns acquisition activity/);
  assert.match(routingArchitecture, /\*\*MERIDIAN\*\* owns the canonical commercial relationship/);
  assert.match(routingArchitecture, /Anonymous page visits and content interactions must not create identifiable CRM or acquisition records/);
  assert.match(routingArchitecture, /HubSpot is not selected/);
  assert.match(routingArchitecture, /No form, submission API, tracking pixel or personal-data capture is authorised/);
  assert.match(readme, /meridian-acquira-enquiry-routing\.md/);
});


test("draft event contract defines guarded, idempotent routing without authorising data collection", () => {
  assert.match(eventContract, /Status:\*\* Design proposal only/);
  assert.match(eventContract, /event_id/);
  assert.match(eventContract, /generated by the trusted intake service/);
  assert.match(eventContract, /retry must reuse the same/);
  assert.match(eventContract, /MERIDIAN as the proposed canonical commercial relationship record/);
  assert.match(eventContract, /No personal data in URLs, analytics, traces, routine logs or error messages/);
  assert.match(eventContract, /must not claim to offer an active enquiry channel/);
  assert.match(readme, /enquiry-event-contract-draft\.md/);
});


test("MERIDIAN and ACQUIRA integration remains blocked until authoritative interfaces and owners are verified", () => {
  assert.match(eventContract, /Repository and interface discovery \(2026-12-29\)/);
  assert.match(eventContract, /does \*\*not\*\* prove that the systems do not exist elsewhere/);
  assert.match(eventContract, /No authoritative MERIDIAN or ACQUIRA API specification, event schema, authentication contract, sandbox endpoint, or accountable service owner/);
  assert.match(eventContract, /do not create a speculative adapter, endpoint, payload mapping, webhook, CRM write, or integration test/);
  assert.match(eventContract, /non-production test environment are identified and accessible/);
});
