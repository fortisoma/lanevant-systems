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
  { key:"intelligence", number:"01", name:"Intelligence", short:"Understand the environment", tag:"THREATS / AI RISK / CONTEXT" },
  { key:"engineering", number:"02", name:"Engineering", short:"Design protection into systems", tag:"SECURE SYSTEMS / AI ASSURANCE" },
  { key:"resilience", number:"03", name:"Resilience", short:"Prepare systems to endure", tag:"DEPENDENCIES / CONTINUITY / RECOVERY" }
];

const focusAreas = [
  ["01","Threat intelligence &amp; analysis","Interpret threat actors, tactics, techniques and indicators in context; connect credible intelligence to relevant organisational exposure."],
  ["02","Attack surface &amp; vulnerability management","Identify internet-facing assets, weaknesses, misconfigurations and changing exposure; prioritise remediation by context and risk."],
  ["03","Security architecture &amp; zero trust","Design identity-aware access, least privilege, trust boundaries, segmentation and secure-by-design system patterns."],
  ["04","Security assessment &amp; assurance","Examine security controls, configurations, processes and assumptions; document evidence, limitations and actionable findings."],
  ["05","Detection &amp; incident response","Consider security telemetry, detection logic, alert triage, incident coordination, containment and lessons learned."],
  ["06","Cyber resilience &amp; infrastructure protection","Strengthen critical dependencies, endpoint and network protection, continuity planning, backup integrity and recovery readiness."],
  ["07","AI systems security &amp; assurance","Examine the security of AI applications, models, agents, data pipelines, retrieval systems, APIs and connected tools across their lifecycle."],
  ["08","AI-enabled threat intelligence &amp; defence","Consider AI-assisted threat analysis, vulnerability prioritisation and defensive workflows alongside adversarial AI use, automation and emerging attack patterns."]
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
      <a href="#system">System</a><a href="#disciplines">Disciplines</a><a href="#method">Method</a><a href="#ai-security">AI security</a><a href="#who-we-help">Who it is for</a><a href="#engagement">Engagements</a><a href="#perspectives">Perspectives</a>
      <a class="nav-contact" href="#contact">Current status ${icon("north")}</a>
    </nav>
  </header>

  <main id="main-content">
    <section class="opening" aria-labelledby="opening-title">
      <div class="opening-grid" aria-hidden="true"></div>
      <div class="opening-meta"><span>LV—001 / INTELLIGENCE ARCHITECTURE</span><span>PRECISION · INTELLIGENCE · RESILIENCE</span></div>
      <div class="opening-layout">
        <div class="opening-copy">
          <p class="eyebrow"><span>INDEPENDENT CYBERSECURITY / AI SECURITY</span><b>01—04</b></p>
          <h1 id="opening-title">Cybersecurity<br><em>for an AI-shaped world.</em></h1>
          <p class="opening-lede">LANEVANT SYSTEMS is an independent cybersecurity organisation focused on securing the systems organisations depend on—including increasingly intelligent and autonomous technologies—and applying intelligence-led thinking to digital exposure, defensive engineering and resilience.</p>
          <div class="opening-actions"><a class="button-primary" href="#engagement">Explore security pathways</a><a class="quiet-link" href="#disciplines">Explore the architecture <span>↘</span></a></div>
          <div class="opening-footnote"><span class="footnote-rule"></span><span>CONTEXT BEFORE CONTROL</span><span>·</span><span>EVIDENCE BEFORE ASSERTION</span></div>
        </div>
        <div class="opening-art" role="group" aria-label="Interactive conceptual cybersecurity architecture">
          <div class="art-topline"><span>FIG. 001</span><span>CYBERSECURITY ARCHITECTURE / CONCEPTUAL</span><span>NOT TO SCALE</span></div>
          <svg class="topology" viewBox="0 0 660 560" role="group" aria-labelledby="topology-title topology-desc">
            <title id="topology-title">Conceptual cybersecurity architecture</title>
            <desc id="topology-desc">A conceptual security model connecting external threat activity and exposed attack surfaces with identity controls, protected applications and data, security monitoring, incident response and recovery. It is illustrative, not a deployed environment.</desc>
            <defs>
              <pattern id="microgrid" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="currentColor" stroke-opacity=".12" stroke-width=".7"/></pattern>
              <linearGradient id="route" x1="0" x2="1"><stop stop-color="#b5c8ff" stop-opacity=".25"/><stop offset=".5" stop-color="#91a9ff"/><stop offset="1" stop-color="#70d8cb" stop-opacity=".3"/></linearGradient>
            </defs>
            <rect x="1" y="1" width="658" height="558" fill="url(#microgrid)" stroke="currentColor" stroke-opacity=".2"/>
            <path class="boundary" d="M92 105H568V466H92Z"/><path class="boundary boundary-inner" d="M160 165H500V405H160Z"/>
            <text x="108" y="88" class="svg-label">EXTERNAL / UNTRUSTED ZONE</text><text x="176" y="150" class="svg-label">PROTECTED DIGITAL ENVIRONMENT</text>
            <g class="route-lines">
              <path d="M330 105V178M330 260V315M160 235H238M422 235H500M238 235 270 220M390 220 422 235M270 315H160M390 315H500"/>
              <path d="M330 178 270 220 330 260 390 220Z" class="route-highlight"/>
              <path d="M270 315 330 350 390 315" class="route-highlight"/>
            </g>
            <g class="topo-node node-edge topology-interactive" role="button" tabindex="0" data-topology-node="threat" aria-label="Explore threat activity" aria-haspopup="dialog" aria-controls="topology-detail" aria-expanded="false"><rect x="264" y="42" width="132" height="63"/><text x="330" y="66" text-anchor="middle">THREAT ACTIVITY</text><text x="330" y="84" text-anchor="middle" class="svg-small">ACTORS / CAMPAIGNS</text></g>
            <g class="threat-alert" role="img" aria-label="Illustrative threat signal, not a live security alert">
              <path class="threat-alert-link" d="M396 73H416"/>
              <circle class="threat-alert-halo" cx="428" cy="73" r="13"/>
              <circle class="threat-alert-ring" cx="428" cy="73" r="8"/>
              <path class="threat-alert-icon" d="M428 67.5 434 78H422Z"/>
              <path class="threat-alert-mark" d="M428 71V74M428 76.2V76.4"/>
              <text class="threat-alert-label" x="444" y="71">THREAT SIGNAL</text>
              <text class="threat-alert-note" x="444" y="82">ILLUSTRATIVE</text>
            </g>
            <g class="topo-node topology-interactive" role="button" tabindex="0" data-topology-node="identity" aria-label="Explore identity controls" aria-haspopup="dialog" aria-controls="topology-detail" aria-expanded="false"><rect x="264" y="178" width="132" height="82"/><text x="330" y="211" text-anchor="middle">IDENTITY</text><text x="330" y="230" text-anchor="middle" class="svg-small">AUTHENTICATION</text><text x="330" y="244" text-anchor="middle" class="svg-small">PRIVILEGE / TRUST</text></g>
            <g class="topo-node topology-interactive" role="button" tabindex="0" data-topology-node="surface" aria-label="Explore the attack surface" aria-haspopup="dialog" aria-controls="topology-detail" aria-expanded="false"><rect x="94" y="202" width="144" height="66"/><text x="166" y="229" text-anchor="middle">ATTACK SURFACE</text><text x="166" y="247" text-anchor="middle" class="svg-small">EXPOSURE / ENTRY</text></g>
            <g class="topo-node topology-interactive" role="button" tabindex="0" data-topology-node="controls" aria-label="Explore security controls" aria-haspopup="dialog" aria-controls="topology-detail" aria-expanded="false"><rect x="422" y="202" width="144" height="66"/><text x="494" y="229" text-anchor="middle">SECURITY CONTROLS</text><text x="494" y="247" text-anchor="middle" class="svg-small">POLICY / SEGMENTATION</text></g>
            <g class="topo-node node-foundation topology-interactive" role="button" tabindex="0" data-topology-node="assets" aria-label="Explore protected assets" aria-haspopup="dialog" aria-controls="topology-detail" aria-expanded="false"><rect x="264" y="315" width="132" height="70"/><text x="330" y="342" text-anchor="middle">PROTECTED ASSETS</text><text x="330" y="361" text-anchor="middle" class="svg-small">APPLICATIONS / DATA</text></g>
            <g class="topo-node node-side topology-interactive" role="button" tabindex="0" data-topology-node="detection" aria-label="Explore security detection" aria-haspopup="dialog" aria-controls="topology-detail" aria-expanded="false"><rect x="94" y="405" width="144" height="54"/><text x="166" y="428" text-anchor="middle">DETECTION</text><text x="166" y="444" text-anchor="middle" class="svg-small">LOGS / TELEMETRY</text></g>
            <g class="topo-node node-side topology-interactive" role="button" tabindex="0" data-topology-node="recovery" aria-label="Explore response and recovery" aria-haspopup="dialog" aria-controls="topology-detail" aria-expanded="false"><rect x="422" y="405" width="144" height="54"/><text x="494" y="428" text-anchor="middle">RESPONSE &amp; RECOVERY</text><text x="494" y="444" text-anchor="middle" class="svg-small">CONTAIN / RESTORE</text></g>
            <g class="signal-point"><circle cx="330" cy="178" r="4"/><circle cx="238" cy="235" r="4"/><circle cx="422" cy="235" r="4"/><circle cx="330" cy="315" r="4"/><circle cx="238" cy="405" r="4"/><circle cx="422" cy="405" r="4"/></g>
            <text x="30" y="525" class="svg-coord">THREATS / EXPOSURE / CONTROLS / DETECTION / RECOVERY</text><text x="630" y="525" text-anchor="end" class="svg-coord">LV—SEC—001</text>
          </svg>
          <dialog class="topology-dialog" id="topology-detail" aria-labelledby="topology-detail-title" aria-describedby="topology-detail-copy">
            <div class="topology-dialog-content">
              <span class="topology-dialog-kicker">ILLUSTRATIVE COMPONENT / EXPLORER</span>
              <h3 id="topology-detail-title"></h3>
              <p id="topology-detail-copy"></p>
              <span class="topology-dialog-note">CONCEPTUAL MODEL / NOT A LIVE SECURITY SERVICE</span>
            </div>
            <button class="topology-dialog-close" type="button" aria-label="Close component details" autofocus>×</button>
          </dialog>
          <div class="art-bottomline"><span>01 / IDENTIFY EXPOSURE</span><span>02 / APPLY DEFENSIVE CONTROLS</span><span>03 / DETECT, RESPOND, RECOVER</span></div>
        </div>
      </div>
      <div class="opening-baseline"><span>CYBERSECURITY / AI SYSTEMS SECURITY / RESILIENCE</span><a class="opening-scroll-cue" href="#system">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a></div>
    </section>

    <section class="thesis" id="system">
      <div class="section-rail"><span>01</span><span>THE CENTRAL IDEA</span></div>
      <div class="thesis-content"><p class="thesis-statement">Cybersecurity is the discipline of understanding, reducing and managing <em>digital risk</em> — now including the models, agents, data flows and machine-speed interactions reshaping how organisations operate.</p><p class="thesis-aside">LANEVANT is an emerging independent cybersecurity organisation. Its intended focus connects conventional cyber defence with the security of AI-enabled systems and the responsible use of AI in defensive workflows. The objective is not a collection of isolated tools, but protection shaped around the real environment, its human decision-makers and its increasingly autonomous components.</p></div>
      <div class="thesis-index"><span>01—</span><b>WHOLE-SYSTEM THINKING</b><span>02—</span><b>DECISION-USEFUL INTELLIGENCE</b><span>03—</span><b>ENGINEERED RESILIENCE</b></div>
    </section>

    <section class="architecture-section" id="disciplines">
      <div class="section-head">
        <div><p class="eyebrow"><span>02 / THE LANEVANT ARCHITECTURE</span></p><h2>Three disciplines.<br><em>One connected picture.</em></h2></div>
        <p class="section-intro">Explore the connected disciplines behind a coherent cybersecurity posture: understand threats and exposure, engineer effective controls—including for AI systems—and prepare to detect, respond and recover.</p>
      </div>
      <div class="architecture-stage">
        <div class="architecture-map">
          <div class="map-crosshair" aria-hidden="true"></div>
          <svg class="discipline-lines" viewBox="0 0 700 500" aria-hidden="true"><path d="M350 75 140 390H560Z"/><path d="M350 75V250M140 390 350 250 560 390"/><circle cx="350" cy="250" r="112"/></svg>
          <button class="discipline-node intelligence-node is-active" type="button" data-system-node="intelligence" aria-controls="explorer-detail" aria-pressed="true"><span>01 / UNDERSTAND</span><strong>Intelligence</strong><small>Threat intelligence · Exposure · Risk</small></button>
          <button class="discipline-node engineering-node" type="button" data-system-node="engineering" aria-controls="explorer-detail" aria-pressed="false"><span>02 / STRENGTHEN</span><strong>Engineering</strong><small>Zero trust · Secure design · Hardening</small></button>
          <button class="discipline-node resilience-node" type="button" data-system-node="resilience" aria-controls="explorer-detail" aria-pressed="false"><span>03 / ENDURE</span><strong>Resilience</strong><small>Detection · Incident response · Recovery</small></button>
          <div class="architecture-core"><span>LV</span><small>CYBER<br>DEFENCE<br>+ AI SECURITY</small></div>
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
        <p class="section-intro">Eight connected focus areas spanning cyber defence, AI system security, intelligence, engineering and operational resilience. These describe intended areas of focus; scope and availability require confirmation.</p>
      </div>
      <div class="capability-ledger">
        ${focusAreas.map(([n,title,description])=>`<details class="capability-entry"><summary><span class="capability-number">${n}</span><span class="capability-name">${title}</span><span class="capability-description">${description}</span><span class="capability-toggle" aria-hidden="true">+</span></summary><div class="capability-expanded"><p>${description}</p><span>AREA OF FOCUS / SCOPE AND AVAILABILITY REQUIRE CONFIRMATION</span></div></details>`).join("")}
      </div>
    </section>

    <section class="ai-security-section" id="ai-security">
      <div class="section-head">
        <div><p class="eyebrow"><span>04 / SECURITY IN THE AI ERA</span></p><h2>Secure the systems.<br><em>Understand the intelligence.</em></h2></div>
        <p class="section-intro">AI changes both sides of cybersecurity: it creates new systems and trust relationships to protect, while changing how threats can be developed, scaled and detected. LANEVANT treats these as connected—but distinct—security disciplines.</p>
      </div>
      <div class="ai-security-grid">
        <article class="ai-security-card ai-protect">
          <span class="ai-card-index">A / PROTECT AI</span>
          <h3>Security for AI systems.</h3>
          <p>Assess the security boundaries around AI applications and autonomous workflows—from model and data supply chains to tools, identities and the actions an agent is permitted to take.</p>
          <ul>
            <li>Model, application and AI supply-chain security</li>
            <li>Agent identity, permissions, tool access and execution boundaries</li>
            <li>Prompt injection, unsafe outputs, tool misuse and retrieval / data leakage risks</li>
            <li>Model and data supply-chain integrity, evaluation and lifecycle governance</li>
            <li>API security, monitoring, evaluation and lifecycle assurance</li>
          </ul>
          <div class="ai-card-foot">MODELS / AGENTS / DATA / INTEGRATIONS</div>
        </article>
        <article class="ai-security-card ai-defend">
          <span class="ai-card-index">B / APPLY AI RESPONSIBLY</span>
          <h3>Intelligence-led cyber defence.</h3>
          <p>Explore how AI-assisted analysis can support defenders without obscuring evidence, weakening controls or transferring consequential authority to an automated system.</p>
          <ul>
            <li>Threat research, signal correlation and analytical support</li>
            <li>Exposure discovery and context-aware vulnerability prioritisation</li>
            <li>Detection engineering and security-operations assistance</li>
            <li>Human review, traceability, evaluation and controlled action</li>
          </ul>
          <div class="ai-card-foot">ANALYSIS / ASSISTANCE / HUMAN ACCOUNTABILITY</div>
        </article>
      </div>
      <div class="ai-security-principle"><span>THE BOUNDARY THAT MATTERS</span><p>AI-assisted cybersecurity is not the same as AI systems security. One uses AI to support defensive work; the other protects AI technology itself. Both require clear authority, least privilege, evidence, monitoring and accountable human oversight.</p></div>
      <p class="ai-security-caveat">AI SECURITY IS AN INTENDED AREA OF FOCUS. THIS SECTION DESCRIBES THE THREAT AND ENGINEERING LANDSCAPE, NOT A CLAIM THAT EVERY SPECIALIST SERVICE OR OPERATIONAL CAPABILITY IS CURRENTLY AVAILABLE.</p>
    </section>

    <section class="audience-section" id="who-we-help">
      <div class="section-head">
        <div><p class="eyebrow"><span>05 / WHO THIS IS FOR</span></p><h2>Security decisions for <em>complex digital environments.</em></h2></div>
        <p class="section-intro">LANEVANT's intended focus is relevant where digital systems, AI-enabled workflows and operational dependencies create security questions that need clear context and accountable decisions.</p>
      </div>
      <div class="audience-grid">
        <article class="audience-card"><span>01 / AI-ENABLED PRODUCT TEAMS</span><h3>Models, agents &amp; connected applications.</h3><p>Teams building or adopting AI-enabled products, assistants and workflows that connect models to data, APIs, retrieval systems and external tools.</p><small>QUESTIONS / MODEL BOUNDARIES · AGENT IDENTITY · DATA FLOWS</small></article>
        <article class="audience-card"><span>02 / DIGITAL-FIRST ORGANISATIONS</span><h3>Infrastructure, identity &amp; exposure.</h3><p>Organisations whose operations depend on cloud services, networks, applications, identities, suppliers and an expanding external attack surface.</p><small>QUESTIONS / ASSET CONTEXT · ACCESS · CONTROL DESIGN</small></article>
        <article class="audience-card"><span>03 / LEADERS &amp; SECURITY TEAMS</span><h3>Risk, assurance &amp; resilience.</h3><p>Decision-makers who need to understand what is known, which risks matter, what should happen first and how recovery assumptions are tested.</p><small>QUESTIONS / EVIDENCE · PRIORITY · ACCOUNTABILITY</small></article>
      </div>
      <p class="audience-caveat">INTENDED AUDIENCES AND PROBLEM CONTEXTS — NOT CLAIMS OF EXISTING CLIENT WORK OR CONFIRMED SERVICE AVAILABILITY.</p>
    </section>

    <section class="engagement-section" id="engagement">
      <div class="section-head">
        <div><p class="eyebrow"><span>06 / INTENDED ENGAGEMENT PATHWAYS</span></p><h2>Start with the question.<br><em>Follow the evidence.</em></h2></div>
        <p class="section-intro">A useful starting point is the security decision an organisation needs to make. These pathways organise the kinds of questions a future engagement may address; scope and availability must be confirmed before any work is agreed.</p>
      </div>
      <div class="engagement-grid">
        <article class="engagement-card"><span>PATHWAY 01 / UNDERSTAND</span><h3>Establish exposure.</h3><p>Build a clearer picture of relevant assets, external exposure, vulnerabilities, threat context and the dependencies that shape risk.</p><ul><li>What is exposed, and why does it matter?</li><li>Which observations are verified?</li><li>What deserves attention first?</li></ul><small>INTELLIGENCE / EXPOSURE / PRIORITISATION</small><a class="engagement-page-link" href="./security-posture/">Explore security posture <span>↗</span></a></article>
        <article class="engagement-card"><span>PATHWAY 02 / STRENGTHEN</span><h3>Secure systems and AI.</h3><p>Examine architecture, identity, permissions, trust boundaries and the controls around applications, models, agents and data.</p><ul><li>Where should trust begin and end?</li><li>Can identities and tools act only within intended permissions?</li><li>How are controls evaluated?</li></ul><small>ARCHITECTURE / AI SECURITY / ASSURANCE</small><a class="engagement-page-link" href="./ai-systems-security/">Explore AI systems security <span>↗</span></a></article>
        <article class="engagement-card"><span>PATHWAY 03 / ENDURE</span><h3>Strengthen resilience.</h3><p>Consider detection, incident coordination, continuity, backup integrity and recovery assumptions across critical dependencies.</p><ul><li>How would a security event be recognised?</li><li>Who owns consequential decisions?</li><li>What has actually been tested?</li></ul><small>DETECTION / RESPONSE / RECOVERY</small><a class="engagement-page-link" href="./cyber-resilience/">Explore cyber resilience <span>↗</span></a></article>
      </div>
      <div class="engagement-boundary"><span>ENGAGEMENT BOUNDARY</span><p>These are proposed pathways for explaining LANEVANT's intended focus. They are not a published service catalogue, emergency-response promise, certification or statement that delivery capacity is currently operational.</p><a href="#contact">Review current engagement status <span>↘</span></a></div>
    </section>

    <section class="method-section" id="method">
      <div class="method-intro"><p class="eyebrow"><span>07 / THE METHOD</span></p><h2>From signal<br>to <em>stronger systems.</em></h2><p>Cybersecurity requires more than identifying a weakness. A disciplined approach connects asset discovery and threat context to risk-based priorities, engineered controls, monitoring and tested recovery. The sequence below describes the intended method, not a claim of currently operating services.</p></div>
      <div class="method-sequence">
        <article><span>01</span><div><small>ESTABLISH CONTEXT</small><h3>Observe</h3><p>Establish critical assets, internet-facing exposure, identities, attack paths, business dependencies and relevant threat context.</p></div></article>
        <article><span>02</span><div><small>MAKE MEANING</small><h3>Interpret</h3><p>Assess vulnerabilities, configuration weaknesses, control coverage and likely impact; separate verified findings from assumptions.</p></div></article>
        <article><span>03</span><div><small>DESIGN THE RESPONSE</small><h3>Engineer</h3><p>Shape least-privilege access, segmentation, secure configuration, protective controls and risk-based remediation priorities.</p></div></article>
        <article><span>04</span><div><small>TEST THE OUTCOME</small><h3>Verify</h3><p>Validate control effectiveness, review detection and response assumptions, and exercise continuity and recovery arrangements.</p></div></article>
      </div>
    </section>

    <section class="assurance-section" id="assurance">
      <div class="section-head">
        <div><p class="eyebrow"><span>08 / THE EVIDENCE STANDARD</span></p><h2>Make risk<br><em>decision-ready.</em></h2></div>
        <p class="section-intro">Security language is easy to publish. Useful security understanding is harder. A sound assessment should help decision-makers see what is known, what matters, what remains uncertain and what action is proportionate.</p>
      </div>
      <div class="assurance-layout">
        <div class="assurance-lead"><span>AN ILLUSTRATIVE DECISION FRAMEWORK</span><h3>From a technical observation to an accountable decision.</h3><p>The framework below describes the information a rigorous security decision should make visible. It is an explanatory model, not a sample client report, completed assessment or currently available LANEVANT deliverable.</p></div>
        <ol class="assurance-steps">
          <li><span>01</span><div><h3>Scope &amp; criticality</h3><p>Which assets, identities, services and dependencies are in scope—and why do they matter?</p></div><b>BOUNDARY</b></li>
          <li><span>02</span><div><h3>Evidence &amp; exposure</h3><p>What was directly observed, how was it established, and what exposure does it create?</p></div><b>OBSERVATION</b></li>
          <li><span>03</span><div><h3>Threat &amp; plausible impact</h3><p>Which credible threat scenarios or attack paths could make the exposure consequential?</p></div><b>CONTEXT</b></li>
          <li><span>04</span><div><h3>Control effectiveness</h3><p>Which safeguards exist, what has been tested, and where are the limitations or gaps?</p></div><b>VALIDATION</b></li>
          <li><span>05</span><div><h3>Prioritised action</h3><p>What should happen first, who owns the decision, and what trade-offs are involved?</p></div><b>DECISION</b></li>
          <li><span>06</span><div><h3>Residual risk &amp; verification</h3><p>What remains after action, what needs acceptance, and how will improvement be verified?</p></div><b>ACCOUNTABILITY</b></li>
        </ol>
      </div>
      <p class="assurance-footnote">ILLUSTRATIVE FRAMEWORK / NO CUSTOMER DATA, FINDINGS OR PERFORMANCE CLAIMS ARE REPRESENTED.</p>
    </section>

    <section class="perspective-section" id="perspectives">
      <div class="section-head">
        <div><p class="eyebrow"><span>09 / RESEARCH & PERSPECTIVES</span></p><h2>Look beyond<br><em>the obvious.</em></h2></div>
        <p class="section-intro">A considered security perspective is built by examining technology, threats and operational realities in context. These are the editorial territories LANEVANT intends to develop.</p>
      </div>
      <div class="perspective-list">
        <article><span>01 / THREAT CONTEXT</span><h3>Signals, actors<br>&amp; exposure</h3><p>Threat actor behaviour, attack techniques, indicators, exploited vulnerabilities and the changing exposure of digital assets.</p><b>INTELLIGENCE / CONTEXT / RISK</b></article>
        <article><span>02 / SECURE SYSTEMS</span><h3>Architecture<br>&amp; assurance</h3><p>Identity and access management, zero-trust principles, network segmentation, secure configuration and control assurance.</p><b>ENGINEERING / DESIGN / CONTROL</b></article>
        <article><span>03 / AI &amp; AUTONOMOUS SYSTEMS</span><h3>Models, agents<br>&amp; trust boundaries</h3><p>AI application security, agent permissions, prompt-injection exposure, model and data supply chains, and human oversight of automated actions.</p><b>AI SECURITY / AGENTS / ASSURANCE</b></article><article><span>04 / OPERATIONAL RESILIENCE</span><h3>Dependencies<br>&amp; recovery</h3><p>Security monitoring, incident response, containment, backup integrity, continuity planning and recovery readiness.</p><b>DEPENDENCIES / CONTINUITY / RECOVERY</b></article>
      </div>
      <p class="editorial-status"><span></span> EDITORIAL FRAMEWORK IN DEVELOPMENT — NO RESEARCH PAPERS OR INTELLIGENCE PRODUCTS ARE CURRENTLY PUBLISHED HERE.</p>
    </section>

    <section class="principles-section">
      <div class="section-rail"><span>10</span><span>OPERATING PRINCIPLES</span></div>
      <div class="principles-heading"><h2>Principles over<br><em>promises.</em></h2><p>Trust is earned through the quality of the work, the honesty of the assessment and the discipline to show what has — and has not — been established.</p></div>
      <div class="principle-grid"><div><span>01</span><h3>Evidence before assertion</h3><p>Trace conclusions to observations, validated information and clearly stated assumptions.</p></div><div><span>02</span><h3>Security by design</h3><p>Build resilience into systems and processes rather than treating it as an afterthought.</p></div><div><span>03</span><h3>Proportionate action</h3><p>Address meaningful risk while respecting operational realities and constraints.</p></div><div><span>04</span><h3>Human accountability</h3><p>Keep responsibility, authority and consequential decisions explicit.</p></div></div>
    </section>

    <section class="closing-section" id="contact">
      <div class="closing-grid" aria-hidden="true"></div>
      <div class="closing-inner"><p class="eyebrow"><span>11 / CURRENT POSITION</span></p><h2>Clarity is where<br>stronger security <em>begins.</em></h2><p>LANEVANT is establishing its public presence. Formal enquiry channels and confirmed service information will be published when they are ready. This website does not currently accept or transmit enquiries.</p><a class="closing-action" href="#engagement">Review intended engagement pathways <span>↗</span></a><span class="status-label">FORMAL ENQUIRIES NOT YET OPEN</span></div>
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
