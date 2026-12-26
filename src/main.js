import "./style.css";

const icon = (name) => {
  const paths = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUp: '<path d="M7 17 17 7M7 7h10v10"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="m12 12 6-6M12 3v2M21 12h-2"/>',
    network: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="m11 7-5 9m7-9 5 9M7 18h10"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 8v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8 4.8-2.2Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>'
  };
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${paths[name] ?? paths.arrow}</svg>`;
};

const capabilities = [
  { n:"01", icon:"shield", title:"Cybersecurity strategy", text:"Turn security priorities into a coherent programme grounded in business context, risk and measurable outcomes." , detail:"A clear security direction begins with the organisation: what it depends on, what it needs to protect and which risks deserve attention first.", questions:["Which business services and assets are most important?","Where do security priorities, ownership and investment need greater clarity?","How should progress and residual risk be made visible?"] },
  { n:"02", icon:"radar", title:"Threat intelligence", text:"Develop a clearer picture of relevant threats, adversary behaviour and the signals that matter to decisions." , detail:"Intelligence is useful when it is relevant to a decision. This discipline connects external signals and threat context to the systems, people and objectives an organisation needs to protect.", questions:["Which threat developments are relevant to this environment?","What evidence distinguishes a meaningful signal from background noise?","How should intelligence inform defensive priorities?"] },
  { n:"03", icon:"scan", title:"Security assessment", text:"Identify weaknesses, test assumptions and establish a defensible view of exposure across digital environments." , detail:"A useful assessment makes its scope, evidence and limitations clear. It should help decision-makers understand exposure without overstating certainty.", questions:["What is in scope, and what remains outside the assessment?","Which weaknesses or control gaps are material to the organisation?","What evidence is needed to validate findings and priorities?"] },
  { n:"04", icon:"lock", title:"Security engineering", text:"Design practical safeguards, secure architectures and controls that support resilient operations." , detail:"Security engineering considers protection throughout the design and operation of digital systems, balancing technical safeguards with usability and operational needs.", questions:["Where should security requirements enter the design lifecycle?","How should identity, access, data and system boundaries be protected?","How can controls be tested and maintained over time?"] },
  { n:"05", icon:"network", title:"Infrastructure resilience", text:"Strengthen the systems, dependencies and recovery practices that keep essential services dependable." , detail:"Resilience depends on understanding dependencies and preparing for disruption. The focus is on continuity, recoverability and the ability to learn from tests and incidents.", questions:["Which dependencies could interrupt important services?","Are recovery assumptions realistic and testable?","How are lessons translated into stronger continuity?"] },
  { n:"06", icon:"layers", title:"Security operations", text:"Improve the workflows, coordination and evidence behind detection, response and continuous improvement.", detail:"Security operations connect people, processes and technology. Clear workflows and decision rights help teams respond consistently and improve from evidence.", questions:["Are responsibilities and escalation paths understood?","Can important events be detected, investigated and recorded?","How are operational lessons fed back into security improvements?"] },
];

const principles = [
  ["01","Evidence before assertion","Recommendations should be traceable to observations, validated information and clearly stated assumptions."],
  ["02","Security by design","Resilience is engineered into systems and processes, not added as an afterthought."],
  ["03","Proportionate action","Controls should address meaningful risk while respecting operational realities."],
  ["04","Human accountability","Technology can extend capability; responsibility, authority and consequential decisions remain explicit."]
];

const app = document.querySelector("#app");

app.innerHTML = `
  <a class="skip-link" href="#main-content">Skip to content</a>
  <div class="site-shell">
    <div class="topline"><div class="container topline-inner"><span class="status-mark"></span><span>INDEPENDENT SECURITY ENGINEERING & INTELLIGENCE</span><span class="topline-right">PRECISION / INTELLIGENCE / RESILIENCE</span></div></div>
    <header class="header" id="top">
      <div class="container nav-wrap">
        <a class="brand" href="#top" aria-label="LANEVANT home">
          <span class="brand-mark"><span></span><span></span><span></span></span>
          <span class="brand-word">LANEVANT</span>
        </a>
        <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="primary-nav">${icon("menu")}</button>
        <nav class="nav" id="primary-nav" aria-label="Primary navigation">
          <a href="#capabilities">Capabilities</a><a href="#model">Our model</a><a href="#approach">Approach</a><a href="#sectors">Sectors</a><a href="#perspectives">Perspectives</a><a href="#engagement">Engagement</a>
          <a class="nav-cta" href="#contact">Enquiry status ${icon("arrowUp")}</a>
        </nav>
      </div>
    </header>

    <main id="main-content">
      <section class="hero">
        <div class="hero-grid"></div><div class="hero-orbit orbit-one"></div><div class="hero-orbit orbit-two"></div>
        <div class="container hero-inner">
          <div class="hero-copy">
            <div class="eyebrow"><span class="eyebrow-line"></span> SECURITY FOR A COMPLEX WORLD</div>
            <h1>Clarity in the<br><em>face of complexity.</em></h1>
            <p class="hero-lede">We bring together cybersecurity, security engineering and intelligence to help organisations understand risk, strengthen resilience and make better security decisions.</p>
            <div class="hero-actions"><a class="button button-primary" href="#capabilities">Explore our capabilities ${icon("arrow")}</a><a class="text-link" href="#approach">How we think <span>↘</span></a></div>
            <div class="hero-proof"><span class="proof-rule"></span><span>DISCIPLINED BY EVIDENCE</span><span class="proof-dot">·</span><span>BUILT FOR RESILIENCE</span></div>
          </div>
          <div class="hero-visual" aria-label="Abstract security systems visual" role="img">
            <div class="visual-label label-top"><span>LV / 001</span><span>OPERATIONAL PICTURE</span></div>
            <div class="radar-frame">
              <div class="radar-ring ring-a"></div><div class="radar-ring ring-b"></div><div class="radar-ring ring-c"></div>
              <div class="radar-cross cross-h"></div><div class="radar-cross cross-v"></div>
              <div class="radar-sweep"></div><div class="radar-core"></div>
              <span class="radar-point point-a"></span><span class="radar-point point-b"></span><span class="radar-point point-c"></span>
              <span class="radar-coordinate coord-a">SECURITY SIGNAL</span><span class="radar-coordinate coord-b">DIGITAL SYSTEMS</span>
              <div class="radar-center">L<span>V</span></div>
            </div>
            <div class="visual-label label-bottom"><span>ASSESS</span><i></i><span>UNDERSTAND</span><i></i><span>STRENGTHEN</span></div>
            <div class="visual-index">01 <span>/</span> 04</div>
          </div>
        </div>
        <div class="hero-foot container"><span>INDEPENDENT THINKING. ENGINEERED RESILIENCE.</span><span>SCROLL TO EXPLORE <b>↓</b></span></div>
      </section>

      <section class="intro section-light">
        <div class="container intro-grid">
          <div class="section-kicker dark-kicker"><span>01</span><span>WHO WE ARE</span></div>
          <div class="intro-main"><p class="statement">Security is not a product. It is a <em>discipline</em> — built through understanding, engineering and continuous attention.</p><p class="intro-note">LANEVANT is an emerging security organisation focused on the intersection of cyber resilience, technical assurance and intelligence-led decision-making. We believe effective security starts with seeing the environment clearly.</p></div>
          <div class="intro-aside"><div class="aside-rule"></div><span>OUR MANDATE</span><strong>Make the complex<br>understandable.<br>Make the essential<br>more resilient.</strong></div>
        </div>
      </section>


      <section class="system-model section-mid" id="model">
        <div class="container">
          <div class="section-heading model-heading">
            <div><div class="section-kicker"><span>02</span><span>THE LANEVANT MODEL</span></div><h2>One security picture.<br><em>Connected disciplines.</em></h2></div>
            <p>Effective protection depends on understanding how people, technology, information and operational dependencies interact. We connect the disciplines needed to make that picture actionable.</p>
          </div>
          <div class="model-visual" role="img" aria-label="LANEVANT security model connecting intelligence, engineering and resilience">
            <div class="model-orbit model-orbit-outer"></div><div class="model-orbit model-orbit-inner"></div>
            <div class="model-axis model-axis-horizontal"></div><div class="model-axis model-axis-vertical"></div>
            <div class="model-core"><span>LV</span><small>SECURITY<br>CONTEXT</small></div>
            <div class="model-node model-node-intel"><span class="model-node-index">01 / UNDERSTAND</span><strong>Intelligence</strong><small>Signals · Threats · Context</small></div>
            <div class="model-node model-node-engineer"><span class="model-node-index">02 / STRENGTHEN</span><strong>Engineering</strong><small>Architecture · Controls · Assurance</small></div>
            <div class="model-node model-node-resilience"><span class="model-node-index">03 / ENDURE</span><strong>Resilience</strong><small>Continuity · Response · Recovery</small></div>
            <span class="model-caption model-caption-a">OBSERVE</span><span class="model-caption model-caption-b">DESIGN</span><span class="model-caption model-caption-c">VERIFY</span>
          </div>
          <div class="model-foot"><span>CONTEXT BEFORE CONTROL</span><span>ENGINEERING WITH EVIDENCE</span><span>RESILIENCE BY DESIGN</span></div>
        </div>
      </section>

      <section class="architecture-explorer section-mid" id="architecture">
        <div class="container">
          <div class="section-heading">
            <div><div class="section-kicker"><span>03</span><span>EXPLORE THE SYSTEM</span></div><h2>Security is a<br><em>connected system.</em></h2></div>
            <p>Select a discipline to explore how intelligence, engineering and resilience inform one another. This is an explanatory model, not a representation of a deployed LANEVANT environment.</p>
          </div>
          <div class="explorer-layout">
            <div class="explorer-diagram" aria-label="Interactive conceptual security architecture diagram">
              <svg class="explorer-connectors" viewBox="0 0 600 420" role="img" aria-labelledby="explorer-svg-title explorer-svg-desc"><title id="explorer-svg-title">Connected security disciplines</title><desc id="explorer-svg-desc">Three connected disciplines surround a shared security context: intelligence, engineering and resilience.</desc><path d="M300 92 L145 300 L455 300 Z"/><path d="M300 92 L300 210 L145 300 M300 210 L455 300" class="connector-inner"/><circle cx="300" cy="210" r="74" class="connector-orbit"/></svg>
              <button class="explorer-node explorer-node-intelligence is-active" type="button" data-system-node="intelligence" aria-pressed="true"><span>01 / UNDERSTAND</span><strong>Intelligence</strong><small>Signals · Threats · Context</small></button>
              <button class="explorer-node explorer-node-engineering" type="button" data-system-node="engineering" aria-pressed="false"><span>02 / STRENGTHEN</span><strong>Engineering</strong><small>Architecture · Controls · Assurance</small></button>
              <button class="explorer-node explorer-node-resilience" type="button" data-system-node="resilience" aria-pressed="false"><span>03 / ENDURE</span><strong>Resilience</strong><small>Continuity · Response · Recovery</small></button>
              <div class="explorer-core"><span>LV</span><small>SHARED<br>CONTEXT</small></div>
              <span class="explorer-legend">CONCEPTUAL SYSTEM MODEL / 001</span>
            </div>
            <div class="explorer-detail" aria-live="polite" aria-atomic="true"><span class="detail-index">01 / INTELLIGENCE</span><h3>Understand the environment.</h3><p>Build a decision-relevant picture from evidence, signals, assets, dependencies and the context in which systems operate.</p><ul><li>Identify what matters and why.</li><li>Distinguish meaningful signals from noise.</li><li>Make assumptions and uncertainty visible.</li></ul><div class="detail-linkline">THE INPUT TO INFORMED SECURITY DECISIONS</div></div>
          </div>
        </div>
      </section>

      <section class="capabilities section-dark" id="capabilities">
        <div class="container">
          <div class="section-heading"><div><div class="section-kicker"><span>03</span><span>WHAT WE FOCUS ON</span></div><h2>Capability, connected.</h2></div><p>Security challenges rarely exist in isolation. Our areas of focus connect intelligence, technical understanding and practical engineering.</p></div>
          <div class="capability-grid">${capabilities.map(c=>`<button class="capability-card reveal" type="button" data-capability="${c.n}" aria-haspopup="dialog" aria-controls="capability-dialog"><span class="card-top"><span class="card-number">${c.n}</span><span class="card-icon">${icon(c.icon)}</span></span><span class="capability-title">${c.title}</span><span class="capability-summary">${c.text}</span><span class="card-arrow">${icon("arrowUp")}</span></button>`).join("")}</div>
        </div>
      </section>

      <section class="approach section-mid" id="approach">
        <div class="container approach-grid">
          <div class="approach-heading"><div class="section-kicker"><span>04</span><span>HOW WE WORK</span></div><h2>From signal<br>to <em>confidence.</em></h2><p>Good security work follows a clear line of reasoning. We favour deliberate assessment, transparent decisions and improvements that can be verified.</p><a class="text-link light-link" href="#principles">Our operating principles <span>↘</span></a></div>
          <div class="approach-steps">
            <div class="approach-line"></div>
            <article class="step reveal"><span class="step-no">01</span><div><h3>Understand the environment</h3><p>Establish context, critical assets, dependencies, objectives and the constraints that shape the problem.</p></div><span class="step-icon">${icon("compass")}</span></article>
            <article class="step reveal"><span class="step-no">02</span><div><h3>Assess what matters</h3><p>Examine evidence, identify exposure and distinguish material risk from background noise.</p></div><span class="step-icon">${icon("scan")}</span></article>
            <article class="step reveal"><span class="step-no">03</span><div><h3>Engineer the response</h3><p>Develop proportionate controls, clear priorities and practical plans for strengthening resilience.</p></div><span class="step-icon">${icon("layers")}</span></article>
            <article class="step reveal"><span class="step-no">04</span><div><h3>Verify and improve</h3><p>Measure whether changes work, preserve the evidence and adapt as the environment evolves.</p></div><span class="step-icon">${icon("check")}</span></article>
          </div>
        </div>
      </section>

      <section class="sectors section-light" id="sectors">
        <div class="container">
          <div class="section-heading sector-heading"><div><div class="section-kicker dark-kicker"><span>05</span><span>WHERE WE LOOK</span></div><h2>Built around what<br><em>must endure.</em></h2></div><p>Our intended focus spans organisations whose people, information and infrastructure depend on trustworthy digital systems.</p></div>
          <div class="sector-list">
            <div class="sector-row"><span>01</span><strong>Critical infrastructure</strong><span>Resilience across essential systems and dependencies</span><details class="sector-detail"><summary>Explore context</summary><p>Interconnected operational technology, supplier dependencies, service continuity and recovery assumptions can shape the security picture. The relevant scope varies by organisation and environment.</p></details></div>
            <div class="sector-row"><span>02</span><strong>Public sector & institutions</strong><span>Security, assurance and accountable operations</span><details class="sector-detail"><summary>Explore context</summary><p>Complex estates, sensitive information, public accountability, legacy systems and third-party services can create competing assurance and resilience requirements.</p></details></div>
            <div class="sector-row"><span>03</span><strong>Defence & security ecosystems</strong><span>Trusted technology, intelligence and assurance</span><details class="sector-detail"><summary>Explore context</summary><p>Supply-chain trust, information handling, system assurance, access boundaries and the sensitivity of operating environments require careful definition and governance.</p></details></div>
            <div class="sector-row"><span>04</span><strong>Enterprise & technology</strong><span>Digital risk, secure engineering and continuity</span><details class="sector-detail"><summary>Explore context</summary><p>Cloud and platform dependencies, identity, product security, data flows and business continuity are often tightly connected across modern digital organisations.</p></details></div>
          </div>
        </div>
      </section>

      <section class="readiness-tool section-light" id="readiness">
        <div class="container readiness-layout">
          <div class="readiness-intro"><div class="section-kicker dark-kicker"><span>07</span><span>RESILIENCE SELF-CHECK</span></div><h2>Four questions.<br><em>A clearer starting point.</em></h2><p>Use this short reflection to identify where your organisation may need a closer look. It is an educational prompt, not a security assessment, audit, certification or measure of actual security.</p><div class="readiness-note"><span class="note-mark">i</span><span>Your answers stay in this browser session. Nothing is submitted, stored or transmitted.</span></div></div>
          <form class="readiness-form" id="readiness-form">
            <fieldset class="readiness-question"><legend><span>01</span>Can you identify the systems and services most critical to your organisation?</legend><label><input type="radio" name="visibility" value="0" required><span>No clear or current picture</span></label><label><input type="radio" name="visibility" value="1"><span>Partially documented</span></label><label><input type="radio" name="visibility" value="2"><span>Documented and regularly reviewed</span></label></fieldset>
            <fieldset class="readiness-question"><legend><span>02</span>How are access rights and privileged accounts reviewed?</legend><label><input type="radio" name="access" value="0" required><span>Ad hoc or unclear</span></label><label><input type="radio" name="access" value="1"><span>Reviewed periodically</span></label><label><input type="radio" name="access" value="2"><span>Owned, evidenced and routinely reviewed</span></label></fieldset>
            <fieldset class="readiness-question"><legend><span>03</span>Have recovery arrangements for important services been tested?</legend><label><input type="radio" name="recovery" value="0" required><span>Not tested or uncertain</span></label><label><input type="radio" name="recovery" value="1"><span>Some elements tested</span></label><label><input type="radio" name="recovery" value="2"><span>Tested, recorded and improved</span></label></fieldset>
            <fieldset class="readiness-question"><legend><span>04</span>Can you show evidence that important security controls are working?</legend><label><input type="radio" name="assurance" value="0" required><span>Evidence is limited</span></label><label><input type="radio" name="assurance" value="1"><span>Evidence exists for some controls</span></label><label><input type="radio" name="assurance" value="2"><span>Evidence is routinely reviewed</span></label></fieldset>
            <button class="button button-primary readiness-submit" type="submit">Review my responses →</button>
            <div class="readiness-result" id="readiness-result" role="status" aria-live="polite" hidden></div>
            <p class="readiness-disclaimer">This reflection does not evaluate your systems or establish a risk rating. Do not enter sensitive, confidential or operational security information.</p>
          </form>
        </div>
      </section>

      <section class="perspectives section-dark" id="perspectives">
        <div class="container">
          <div class="section-heading perspectives-heading">
            <div><div class="section-kicker"><span>06</span><span>RESEARCH & PERSPECTIVES</span></div><h2>Understand the<br><em>changing terrain.</em></h2></div>
            <p>Security decisions improve when technical developments are examined in context. This is the editorial framework for future LANEVANT research and analysis.</p>
          </div>
          <div class="perspective-grid">
            <article class="perspective-card"><span>01 / THREAT LANDSCAPE</span><h3>Signals, actors & exposure</h3><p>Examine relevant threat developments, adversary behaviour and the conditions that shape organisational exposure.</p><small>INTELLIGENCE / CONTEXT / RISK</small></article>
            <article class="perspective-card"><span>02 / SECURE SYSTEMS</span><h3>Architecture & assurance</h3><p>Explore the engineering choices, design principles and assurance questions behind trustworthy digital environments.</p><small>ENGINEERING / DESIGN / CONTROL</small></article>
            <article class="perspective-card"><span>03 / OPERATIONAL RESILIENCE</span><h3>Continuity & recovery</h3><p>Consider dependencies, operational readiness and the evidence needed to understand whether resilience assumptions hold.</p><small>DEPENDENCIES / CONTINUITY / RECOVERY</small></article>
          </div>
          <p class="perspectives-status">Editorial framework in development. No research papers or intelligence products are currently published in this section.</p>
        </div>
      </section>

      <section class="principles section-dark" id="principles">
        <div class="container principles-grid">
          <div class="principles-intro"><div class="section-kicker"><span>07</span><span>WHAT GUIDES US</span></div><h2>Principles<br>over <em>promises.</em></h2><p>Trust is earned through the quality of the work, the honesty of the assessment and the discipline to show what has — and has not — been established.</p></div>
          <div class="principle-list">${principles.map(p=>`<article class="principle reveal"><span>${p[0]}</span><div><h3>${p[1]}</h3><p>${p[2]}</p></div><b>+</b></article>`).join("")}</div>
        </div>
      </section>

      <section class="engagement section-mid" id="engagement">
        <div class="container">
          <div class="section-heading engagement-heading">
            <div><div class="section-kicker"><span>08</span><span>HOW AN ENGAGEMENT TAKES SHAPE</span></div><h2>Start with the<br><em>right questions.</em></h2></div>
            <p>Security work is most useful when the problem is understood before a solution is prescribed. A disciplined engagement begins with context and makes its assumptions visible.</p>
          </div>
          <div class="engagement-grid">
            <article class="engagement-card reveal"><span class="engagement-number">01 / FRAME</span><div class="engagement-symbol"><span class="engagement-icon engagement-icon-compass">◎</span></div><h3>Define the question</h3><p>Clarify the organisation, the systems or decisions in scope, the concern to be examined and the constraints that matter.</p><span class="engagement-output">CONTEXT / SCOPE / OBJECTIVES</span></article>
            <article class="engagement-card reveal"><span class="engagement-number">02 / EXAMINE</span><div class="engagement-symbol"><span class="engagement-icon engagement-icon-scan">⌖</span></div><h3>Establish the evidence</h3><p>Separate observations from assumptions, understand dependencies and identify what can — and cannot — be concluded.</p><span class="engagement-output">EVIDENCE / EXPOSURE / LIMITATIONS</span></article>
            <article class="engagement-card reveal"><span class="engagement-number">03 / PRIORITISE</span><div class="engagement-symbol"><span class="engagement-icon engagement-icon-arrow">↗</span></div><h3>Determine the next move</h3><p>Frame proportionate options, explain trade-offs and identify how progress could be validated.</p><span class="engagement-output">OPTIONS / PRIORITIES / VALIDATION</span></article>
          </div>
          <p class="engagement-note">The sequence describes LANEVANT's intended working philosophy. Scope, availability, deliverables and responsibilities would be agreed explicitly before any engagement.</p>
        </div>
      </section>

      <section class="questions section-light" id="questions">
        <div class="container questions-grid">
          <div><div class="section-kicker dark-kicker"><span>09</span><span>QUESTIONS & CLARITY</span></div><h2>Clear answers.<br><em>No assumptions.</em></h2><p class="questions-intro">A few important points about LANEVANT's current position and the way security work should be approached.</p></div>
          <div class="question-list">
            <details class="question-item"><summary>Is LANEVANT currently accepting formal engagements?</summary><p>Formal enquiry channels and confirmed service information are still being established. This website does not currently accept or transmit enquiries.</p></details>
            <details class="question-item"><summary>Does LANEVANT provide emergency incident response?</summary><p>No emergency response availability or service-level commitment is being represented here. Organisations facing an active incident should use their established incident-response arrangements and appropriate emergency support channels.</p></details>
            <details class="question-item"><summary>How are findings and recommendations treated?</summary><p>Our stated approach is evidence-led: scope, observations, assumptions, limitations and recommendations should be distinguishable, with uncertainty made explicit.</p></details>
            <details class="question-item"><summary>Can LANEVANT work alongside an existing security team?</summary><p>Collaboration with internal teams is an intended working principle. Any specific role, access, responsibility and scope would need to be agreed before work begins.</p></details>
          </div>
        </div>
      </section>



      <section class="contact section-light" id="contact">
        <div class="container contact-inner">
          <div class="section-kicker dark-kicker"><span>10</span><span>THE NEXT STEP</span></div>
          <div class="contact-content"><h2>Make the next<br>decision a <em>stronger one.</em></h2><p>LANEVANT is establishing its public presence. Our formal enquiry channels and service information will be published as they are confirmed. This website does not currently accept or transmit enquiries.</p><span class="button button-dark contact-status" role="status">Formal enquiries opening soon</span></div>
          <div class="contact-mark"><div class="brand-mark large-mark"><span></span><span></span><span></span></div><span>LV / SYSTEMS</span></div>
        </div>
      </section>
    </main>

    <dialog class="capability-dialog" id="capability-dialog" aria-labelledby="capability-dialog-title"><div class="dialog-topline"><span>LANEVANT / CAPABILITY NOTE</span><button class="dialog-close" type="button" aria-label="Close capability details">CLOSE</button></div><div class="dialog-content"></div></dialog>

    <footer class="footer">
      <div class="container footer-top"><a class="brand footer-brand" href="#top"><span class="brand-mark"><span></span><span></span><span></span></span><span class="brand-word">LANEVANT<span>SYSTEMS</span></span></a><p>Precision. Intelligence. Resilience.</p><a href="#top" class="back-top">BACK TO TOP ↑</a></div>
      <div class="container footer-bottom"><span>© <span id="year"></span> LANEVANT SYSTEMS. ALL RIGHTS RESERVED.</span><span>CYBERSECURITY / INTELLIGENCE / RESILIENCE</span><span>INDEPENDENT SECURITY ORGANISATION</span></div>
    </footer>
  </div>
`;


const systemDetails = {
  intelligence: { index:"01 / INTELLIGENCE", title:"Understand the environment.", description:"Build a decision-relevant picture from evidence, signals, assets, dependencies and the context in which systems operate.", points:["Identify what matters and why.","Distinguish meaningful signals from noise.","Make assumptions and uncertainty visible."], footer:"THE INPUT TO INFORMED SECURITY DECISIONS" },
  engineering: { index:"02 / ENGINEERING", title:"Design protection into the system.", description:"Translate context and requirements into proportionate architectures, safeguards and controls that can be tested and maintained.", points:["Define boundaries, dependencies and trust assumptions.","Integrate safeguards into design and operation.","Verify that controls behave as intended."], footer:"TURNING UNDERSTANDING INTO PRACTICAL CONTROL" },
  resilience: { index:"03 / RESILIENCE", title:"Prepare systems to endure.", description:"Understand how important services withstand disruption, recover from failure and improve through testing and evidence.", points:["Map critical dependencies and recovery priorities.","Exercise continuity and recovery assumptions.","Capture lessons and improve readiness."], footer:"SUSTAINING IMPORTANT SERVICES THROUGH CHANGE" }
};
const explorerDetail = document.querySelector(".explorer-detail");
document.querySelectorAll("[data-system-node]").forEach((button) => button.addEventListener("click", () => {
  const detail = systemDetails[button.dataset.systemNode];
  if (!detail || !explorerDetail) return;
  document.querySelectorAll("[data-system-node]").forEach((node) => { const active = node === button; node.classList.toggle("is-active", active); node.setAttribute("aria-pressed", String(active)); });
  explorerDetail.innerHTML = `<span class="detail-index">${detail.index}</span><h3>${detail.title}</h3><p>${detail.description}</p><ul>${detail.points.map((point) => `<li>${point}</li>`).join("")}</ul><div class="detail-linkline">${detail.footer}</div>`;
}));
const readinessForm = document.querySelector("#readiness-form");
const readinessResult = document.querySelector("#readiness-result");
readinessForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!readinessForm.reportValidity() || !readinessResult) return;
  const score = [...new FormData(readinessForm).values()].map(Number).reduce((sum, value) => sum + value, 0);
  const outcome = score <= 3 ? ["A useful starting point","Several foundational questions may benefit from clarification. Start by identifying critical services, owners and the evidence needed to understand their current state."] : score <= 6 ? ["Some foundations are visible","Your responses suggest that some practices are established while others may need more consistent ownership, evidence or testing."] : ["Established practices to keep testing","Your responses indicate that several practices are described as routine. Continue validating them through evidence, exercises and reviews; documented practice is not proof that controls are effective."];
  readinessResult.hidden = false;
  readinessResult.innerHTML = `<span class="result-label">REFLECTION / NOT A SECURITY RATING</span><h3>${outcome[0]}</h3><p>${outcome[1]}</p><button class="result-reset" type="reset" form="readiness-form">Review answers again</button>`;
  readinessResult.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",block:"nearest"});
});
readinessForm?.addEventListener("reset", () => { if (readinessResult) readinessResult.hidden = true; });

const capabilityDialog = document.querySelector("#capability-dialog");
const capabilityDialogContent = capabilityDialog?.querySelector(".dialog-content");
const capabilityDialogClose = capabilityDialog?.querySelector(".dialog-close");
document.querySelectorAll("[data-capability]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const capability = capabilities.find((item) => item.n === trigger.dataset.capability);
    if (!capability || !capabilityDialog || !capabilityDialogContent) return;
    capabilityDialogContent.innerHTML = `<span class="dialog-index">${capability.n} / AREA OF FOCUS</span><h2 id="capability-dialog-title">${capability.title}</h2><p class="dialog-description">${capability.detail}</p><h3>Questions this discipline helps frame</h3><ul>${capability.questions.map((question) => `<li>${question}</li>`).join("")}</ul><p class="dialog-caveat">These are areas of focus, not a representation that a particular service, certification or operational capability is currently available.</p>`;
    capabilityDialog.showModal();
  });
});
capabilityDialogClose?.addEventListener("click", () => capabilityDialog.close());
capabilityDialog?.addEventListener("click", (event) => { if (event.target === capabilityDialog) capabilityDialog.close(); });

const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const mobileNavigation = window.matchMedia("(max-width: 720px)");

const setNavigationOpen = (open, { restoreFocus = false } = {}) => {
  if (!menuToggle || !nav) return;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuToggle.innerHTML = icon(open ? "close" : "menu");
  nav.classList.toggle("nav-open", open);
  nav.inert = mobileNavigation.matches && !open;
  document.body.classList.toggle("menu-open", open && mobileNavigation.matches);
  if (open) nav.querySelector("a")?.focus();
  if (restoreFocus) menuToggle.focus();
};

if (nav) nav.inert = mobileNavigation.matches;

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setNavigationOpen(!isOpen, { restoreFocus: isOpen });
});

nav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
  const destination = link.hash ? document.querySelector(link.hash) : null;
  setNavigationOpen(false);
  if (mobileNavigation.matches && destination) {
    if (!destination.hasAttribute("tabindex")) destination.setAttribute("tabindex", "-1");
    requestAnimationFrame(() => destination.focus({ preventScroll: true }));
  }
}));

mobileNavigation.addEventListener("change", ({ matches }) => {
  if (!matches) {
    setNavigationOpen(false);
  } else if (nav) {
    nav.inert = menuToggle?.getAttribute("aria-expanded") !== "true";
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const revealObserver = "IntersectionObserver" in window ? new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 }) : null;

document.querySelectorAll(".reveal").forEach((element) => { if (revealObserver) revealObserver.observe(element); else element.classList.add("is-visible"); });

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle?.getAttribute("aria-expanded") === "true") {
    setNavigationOpen(false, { restoreFocus: true });
  }
});
