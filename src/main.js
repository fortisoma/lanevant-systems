import "./style.css";
import "./intelligence-architecture.css";
import { initArchitectureExplorer } from "./modules/architecture-explorer.js";

const icon = (name) => {
  const paths = {
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    north: '<path d="M7 17 17 7M7 7h10v10"/>',
    menu: '<path d="M3 7h18M3 12h18M3 17h18"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>'
  };
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${paths[name] ?? paths.arrow}</svg>`;
};

const disciplines = [
  { key:"intelligence", number:"01", name:"Intelligence", short:"Understand the environment", tag:"SIGNALS / THREATS / CONTEXT" },
  { key:"engineering", number:"02", name:"Engineering", short:"Design protection into systems", tag:"ARCHITECTURE / CONTROLS / ASSURANCE" },
  { key:"resilience", number:"03", name:"Resilience", short:"Prepare systems to endure", tag:"DEPENDENCIES / CONTINUITY / RECOVERY" }
];

const focusAreas = [
  ["01","Cybersecurity strategy","Connect security priorities to business context, critical services and decisions."],
  ["02","Threat intelligence","Interpret relevant threat activity and translate signals into decision-useful context."],
  ["03","Security assessment","Examine exposure, test assumptions and make evidence and limitations explicit."],
  ["04","Security engineering","Design proportionate safeguards, secure architectures and maintainable controls."],
  ["05","Infrastructure resilience","Understand dependencies and strengthen continuity, response and recovery."],
  ["06","Security operations","Improve the workflows, coordination and evidence behind security operations."]
];

const app = document.querySelector("#app");
app.innerHTML = `
<a class="skip-link" href="#main-content">Skip to content</a>
<div class="site-shell">
  <header class="masthead" id="top">
    <a class="wordmark" href="#top" aria-label="LANEVANT SYSTEMS home">
      <span class="wordmark-symbol" aria-hidden="true"><i></i><i></i><i></i></span>
      <span>LANEVANT<small>SYSTEMS</small></span>
    </a>
    <div class="masthead-center"><span class="live-indicator"></span> INDEPENDENT CYBERSECURITY &amp; INTELLIGENCE</div>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-nav" aria-label="Open navigation">${icon("menu")}</button>
    <nav class="primary-nav" id="primary-nav" aria-label="Primary navigation">
      <a href="#system">System</a><a href="#disciplines">Disciplines</a><a href="#method">Method</a><a href="#perspectives">Perspectives</a>
      <a class="nav-contact" href="#contact">Current status ${icon("north")}</a>
    </nav>
  </header>

  <main id="main-content">
    <section class="opening" aria-labelledby="opening-title">
      <div class="opening-grid" aria-hidden="true"></div>
      <div class="opening-meta"><span>LV—001 / INTELLIGENCE ARCHITECTURE</span><span>PRECISION · INTELLIGENCE · RESILIENCE</span></div>
      <div class="opening-layout">
        <div class="opening-copy">
          <p class="eyebrow"><span>INDEPENDENT SECURITY THINKING</span><b>01—03</b></p>
          <h1 id="opening-title">See the system.<br><em>Secure what matters.</em></h1>
          <p class="opening-lede">A clearer view of digital risk begins with understanding how systems, people, information and dependencies connect.</p>
          <div class="opening-actions"><a class="button-primary" href="#system">Explore the architecture <span>↘</span></a><a class="quiet-link" href="#method">Our point of view <span>↘</span></a></div>
          <div class="opening-footnote"><span class="footnote-rule"></span><span>CONTEXT BEFORE CONTROL</span><span>·</span><span>EVIDENCE BEFORE ASSERTION</span></div>
        </div>
        <div class="opening-art" role="img" aria-label="Abstract architectural map showing connected digital systems and trust boundaries">
          <div class="art-topline"><span>FIG. 001</span><span>ILLUSTRATIVE SYSTEM TOPOLOGY</span><span>NOT TO SCALE</span></div>
          <svg class="topology" viewBox="0 0 660 560" role="img" aria-labelledby="topology-title topology-desc">
            <title id="topology-title">Connected systems topology</title>
            <desc id="topology-desc">An original conceptual diagram of digital services, identity, data, infrastructure and external dependencies connected through trust boundaries.</desc>
            <defs>
              <pattern id="microgrid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width=".7"/></pattern>
              <linearGradient id="route" x1="0" x2="1"><stop stop-color="#b5c8ff" stop-opacity=".25"/><stop offset=".5" stop-color="#91a9ff"/><stop offset="1" stop-color="#70d8cb" stop-opacity=".3"/></linearGradient>
            </defs>
            <rect x="1" y="1" width="658" height="558" fill="url(#microgrid)" stroke="currentColor" stroke-opacity=".2"/>
            <path class="boundary" d="M115 92H545V457H115Z"/><path class="boundary boundary-inner" d="M185 151H475V397H185Z"/>
            <text x="130" y="78" class="svg-label">EXTERNAL TRUST BOUNDARY</text><text x="200" y="138" class="svg-label">CORE DIGITAL ENVIRONMENT</text>
            <g class="route-lines"><path d="M330 94V190M330 270V332M185 274H255M405 274H475M255 230 185 190M405 230 475 190M255 332 185 397M405 332 475 397"/><path d="M330 190 255 230 330 274 405 230Z" class="route-highlight"/></g>
            <g class="topo-node node-edge"><rect x="264" y="38" width="132" height="56"/><text x="330" y="61" text-anchor="middle">EXTERNAL</text><text x="330" y="77" text-anchor="middle" class="svg-small">SUPPLIERS / INTERNET</text></g>
            <g class="topo-node"><rect x="264" y="190" width="132" height="80"/><text x="330" y="223" text-anchor="middle">IDENTITY</text><text x="330" y="242" text-anchor="middle" class="svg-small">ACCESS / TRUST</text></g>
            <g class="topo-node"><rect x="119" y="230" width="136" height="70"/><text x="187" y="258" text-anchor="middle">APPLICATIONS</text><text x="187" y="277" text-anchor="middle" class="svg-small">SERVICES / LOGIC</text></g>
            <g class="topo-node"><rect x="405" y="230" width="136" height="70"/><text x="473" y="258" text-anchor="middle">INFORMATION</text><text x="473" y="277" text-anchor="middle" class="svg-small">DATA / FLOWS</text></g>
            <g class="topo-node node-foundation"><rect x="264" y="332" width="132" height="66"/><text x="330" y="358" text-anchor="middle">FOUNDATION</text><text x="330" y="377" text-anchor="middle" class="svg-small">PLATFORM / NETWORK</text></g>
            <g class="topo-node node-side"><rect x="119" y="397" width="136" height="48"/><text x="187" y="426" text-anchor="middle">OPERATIONS</text></g>
            <g class="topo-node node-side"><rect x="405" y="397" width="136" height="48"/><text x="473" y="426" text-anchor="middle">RECOVERY</text></g>
            <g class="signal-point"><circle cx="330" cy="190" r="4"/><circle cx="255" cy="230" r="4"/><circle cx="405" cy="230" r="4"/><circle cx="330" cy="332" r="4"/></g>
            <text x="30" y="525" class="svg-coord">RELATIONSHIPS / DEPENDENCIES / CONTROL POINTS</text><text x="630" y="525" text-anchor="end" class="svg-coord">LV—SYS—001</text>
          </svg>
          <div class="art-bottomline"><span>01 / MAP THE ENVIRONMENT</span><span>02 / UNDERSTAND THE RELATIONSHIPS</span><span>03 / ENGINEER WITH INTENT</span></div>
        </div>
      </div>
      <div class="opening-baseline"><span>INDEPENDENT THINKING. ENGINEERED RESILIENCE.</span><a href="#system">SCROLL TO EXPLORE ↓</a></div>
    </section>

    <section class="thesis" id="system">
      <div class="section-rail"><span>01</span><span>THE CENTRAL IDEA</span></div>
      <div class="thesis-content"><p class="thesis-statement">Security is not a collection of disconnected controls. It is an understanding of <em>the whole system</em> — and the relationships that make it dependable.</p><p class="thesis-aside">LANEVANT is an emerging cybersecurity and security-intelligence organisation. Its point of view is architectural: understand the environment, interpret what matters, and engineer protection around the systems people depend on.</p></div>
      <div class="thesis-index"><span>01—</span><b>WHOLE-SYSTEM THINKING</b><span>02—</span><b>DECISION-USEFUL INTELLIGENCE</b><span>03—</span><b>ENGINEERED RESILIENCE</b></div>
    </section>

    <section class="architecture-section" id="disciplines">
      <div class="section-head">
        <div><p class="eyebrow"><span>02 / THE LANEVANT ARCHITECTURE</span></p><h2>Three disciplines.<br><em>One connected picture.</em></h2></div>
        <p class="section-intro">Select a discipline. Explore the role it plays, the questions it helps answer and how it connects to the wider security picture.</p>
      </div>
      <div class="architecture-stage">
        <div class="architecture-map">
          <div class="map-crosshair" aria-hidden="true"></div>
          <svg class="discipline-lines" viewBox="0 0 700 500" aria-hidden="true"><path d="M350 75 140 390H560Z"/><path d="M350 75V250M140 390 350 250 560 390"/><circle cx="350" cy="250" r="112"/></svg>
          <button class="discipline-node intelligence-node is-active" type="button" data-system-node="intelligence" aria-controls="explorer-detail" aria-pressed="true"><span>01 / UNDERSTAND</span><strong>Intelligence</strong><small>Signals · Threats · Context</small></button>
          <button class="discipline-node engineering-node" type="button" data-system-node="engineering" aria-controls="explorer-detail" aria-pressed="false"><span>02 / STRENGTHEN</span><strong>Engineering</strong><small>Architecture · Controls · Assurance</small></button>
          <button class="discipline-node resilience-node" type="button" data-system-node="resilience" aria-controls="explorer-detail" aria-pressed="false"><span>03 / ENDURE</span><strong>Resilience</strong><small>Continuity · Response · Recovery</small></button>
          <div class="architecture-core"><span>LV</span><small>SHARED<br>SECURITY CONTEXT</small></div>
          <div class="map-annotation annotation-a">OBSERVE</div><div class="map-annotation annotation-b">INTERPRET</div><div class="map-annotation annotation-c">VERIFY</div>
          <div class="map-coordinates">CONCEPTUAL MODEL / 001</div>
        </div>
        <div class="discipline-detail" id="explorer-detail" aria-live="polite" aria-atomic="true">
          <span class="detail-index">01 / INTELLIGENCE</span><p class="detail-overline">MAKE SENSE OF THE SIGNAL</p><h3>Understand the environment.</h3><p class="detail-copy">Build a decision-relevant picture from evidence, signals, assets, dependencies and the context in which systems operate.</p><ul><li>Identify what matters and why.</li><li>Distinguish meaningful signals from background noise.</li><li>Make assumptions and uncertainty visible.</li></ul><div class="detail-foot">THE INPUT TO INFORMED SECURITY DECISIONS</div>
        </div>
      </div>
      <div class="architecture-caption"><span>THE MODEL IS EXPLANATORY, NOT A REPRESENTATION OF A DEPLOYED LANEVANT ENVIRONMENT.</span><span>SELECT A NODE TO EXPLORE ↗</span></div>
    </section>

    <section class="capability-section" id="capabilities">
      <div class="section-head">
        <div><p class="eyebrow"><span>03 / AREAS OF FOCUS</span></p><h2>Capability follows<br><em>understanding.</em></h2></div>
        <p class="section-intro">Six connected areas of focus. Each is a different lens on the same challenge: making important digital environments more understandable, defensible and resilient.</p>
      </div>
      <div class="capability-ledger">
        ${focusAreas.map(([n,title,description])=>`<details class="capability-entry"><summary><span class="capability-number">${n}</span><span class="capability-name">${title}</span><span class="capability-description">${description}</span><span class="capability-toggle" aria-hidden="true">+</span></summary><div class="capability-expanded"><p>${description}</p><span>AREA OF FOCUS / SCOPE AND AVAILABILITY REQUIRE CONFIRMATION</span></div></details>`).join("")}
      </div>
    </section>

    <section class="method-section" id="method">
      <div class="method-intro"><p class="eyebrow"><span>04 / THE METHOD</span></p><h2>From signal<br>to <em>stronger systems.</em></h2><p>Good security work follows a clear line of reasoning. We favour deliberate assessment, transparent decisions and improvements that can be verified.</p></div>
      <div class="method-sequence">
        <article><span>01</span><div><small>ESTABLISH CONTEXT</small><h3>Observe</h3><p>Understand assets, objectives, people, dependencies and the environment in which systems operate.</p></div></article>
        <article><span>02</span><div><small>MAKE MEANING</small><h3>Interpret</h3><p>Examine evidence, distinguish signal from noise and make uncertainty and assumptions explicit.</p></div></article>
        <article><span>03</span><div><small>DESIGN THE RESPONSE</small><h3>Engineer</h3><p>Develop proportionate architectures, safeguards and priorities that fit the actual context.</p></div></article>
        <article><span>04</span><div><small>TEST THE OUTCOME</small><h3>Verify</h3><p>Check whether changes work, preserve evidence and improve as the environment evolves.</p></div></article>
      </div>
    </section>

    <section class="perspective-section" id="perspectives">
      <div class="section-head">
        <div><p class="eyebrow"><span>05 / RESEARCH & PERSPECTIVES</span></p><h2>Look beyond<br><em>the obvious.</em></h2></div>
        <p class="section-intro">A considered security perspective is built by examining technology, threats and operational realities in context. These are the editorial territories LANEVANT intends to develop.</p>
      </div>
      <div class="perspective-list">
        <article><span>01 / THREAT CONTEXT</span><h3>Signals, actors<br>&amp; exposure</h3><p>Threat developments, adversary behaviour and the conditions that shape organisational exposure.</p><b>INTELLIGENCE / CONTEXT / RISK</b></article>
        <article><span>02 / SECURE SYSTEMS</span><h3>Architecture<br>&amp; assurance</h3><p>Engineering choices, design principles and assurance questions behind trustworthy digital environments.</p><b>ENGINEERING / DESIGN / CONTROL</b></article>
        <article><span>03 / OPERATIONAL RESILIENCE</span><h3>Dependencies<br>&amp; recovery</h3><p>Continuity, operational readiness and the evidence needed to test resilience assumptions.</p><b>DEPENDENCIES / CONTINUITY / RECOVERY</b></article>
      </div>
      <p class="editorial-status"><span></span> EDITORIAL FRAMEWORK IN DEVELOPMENT — NO RESEARCH PAPERS OR INTELLIGENCE PRODUCTS ARE CURRENTLY PUBLISHED HERE.</p>
    </section>

    <section class="principles-section">
      <div class="section-rail"><span>06</span><span>OPERATING PRINCIPLES</span></div>
      <div class="principles-heading"><h2>Principles over<br><em>promises.</em></h2><p>Trust is earned through the quality of the work, the honesty of the assessment and the discipline to show what has — and has not — been established.</p></div>
      <div class="principle-grid"><div><span>01</span><h3>Evidence before assertion</h3><p>Trace conclusions to observations, validated information and clearly stated assumptions.</p></div><div><span>02</span><h3>Security by design</h3><p>Build resilience into systems and processes rather than treating it as an afterthought.</p></div><div><span>03</span><h3>Proportionate action</h3><p>Address meaningful risk while respecting operational realities and constraints.</p></div><div><span>04</span><h3>Human accountability</h3><p>Keep responsibility, authority and consequential decisions explicit.</p></div></div>
    </section>

    <section class="closing-section" id="contact">
      <div class="closing-grid" aria-hidden="true"></div>
      <div class="closing-inner"><p class="eyebrow"><span>07 / CURRENT POSITION</span></p><h2>Clarity is where<br>stronger security <em>begins.</em></h2><p>LANEVANT is establishing its public presence. Formal enquiry channels and confirmed service information will be published when they are ready. This website does not currently accept or transmit enquiries.</p><span class="status-label">FORMAL ENQUIRIES NOT YET OPEN</span></div>
      <div class="closing-mark"><span>LV</span><small>LANEVANT SYSTEMS<br>PRECISION / INTELLIGENCE / RESILIENCE</small></div>
    </section>
  </main>
  <footer class="site-footer"><a class="wordmark footer-wordmark" href="#top"><span class="wordmark-symbol" aria-hidden="true"><i></i><i></i><i></i></span><span>LANEVANT<small>SYSTEMS</small></span></a><span>INDEPENDENT CYBERSECURITY &amp; SECURITY INTELLIGENCE</span><a href="#top">BACK TO TOP ↑</a><small>© <span id="year"></span> LANEVANT SYSTEMS</small></footer>
</div>`;

initArchitectureExplorer();
document.querySelector("#year").textContent = new Date().getFullYear();

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".primary-nav");
const mobileNavigation = window.matchMedia("(max-width: 820px)");
const setNavigationOpen = (open, { restoreFocus = false } = {}) => {
  if (!menuToggle || !nav) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuToggle.innerHTML = icon(open ? "close" : "menu");
  nav.classList.toggle("nav-open", open);
  nav.inert = mobileNavigation.matches && !open;
  document.body.classList.toggle("nav-is-open", mobileNavigation.matches && open);
  if (open) nav.querySelector("a")?.focus();
  else if (restoreFocus) menuToggle.focus();
};
if (nav) nav.inert = mobileNavigation.matches;
menuToggle?.addEventListener("click", () => setNavigationOpen(menuToggle.getAttribute("aria-expanded") !== "true"));
nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  const target = link.getAttribute("href");
  setNavigationOpen(false);
  if (mobileNavigation.matches && target?.startsWith("#")) {
    const section = document.querySelector(target);
    if (section) { section.setAttribute("tabindex", "-1"); section.focus({ preventScroll: true }); }
  }
}));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") setNavigationOpen(false, { restoreFocus: true });
});
mobileNavigation.addEventListener("change", () => {
  setNavigationOpen(false);
  if (nav) nav.inert = mobileNavigation.matches;
});

document.querySelectorAll(".capability-entry").forEach((entry) => {
  entry.addEventListener("toggle", () => {
    if (!entry.open) return;
    document.querySelectorAll(".capability-entry").forEach((other) => { if (other !== entry) other.open = false; });
  });
});
