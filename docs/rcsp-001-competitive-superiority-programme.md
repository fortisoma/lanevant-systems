# RCSP-001 — Rapid7 Competitive Superiority Programme

**Status:** Proposed engineering programme; foundation specification  
**Programme owner:** LANEVANT SYSTEMS  
**Repository baseline:** `landing-pages/conversion-architecture-v1` at `2ed11ac9be4f2cffbcb5bd8bc667876e7863d463`  
**Branch:** `engineering/rcsp-001-competitive-foundation`  
**Release state:** Documentation-only; no merge, production deployment, or shared-preview publication authorised.

## 1. Mission

Establish a disciplined, evidence-led programme to build LANEVANT into a cybersecurity intelligence and digital protection platform that can outperform Rapid7 in selected, explicitly measured capabilities and customer outcomes.

The programme does **not** assume that LANEVANT currently possesses these capabilities, that Rapid7 is deficient in any particular area, or that overall superiority has been demonstrated.

**Strategic positioning:** Beyond reactive cybersecurity. A continuously intelligent digital protection platform.

## 2. Competitive doctrine

1. **Compete on outcomes, not feature counts.** A feature is valuable only when it improves prevention, detection, investigation, decision quality, remediation, assurance, or customer understanding.
2. **Evidence before claims.** Every comparison must identify the source, observation date, scope, test conditions, confidence, and limitations.
3. **Parity is not superiority.** Reproducing a competitor capability establishes coverage, not advantage.
4. **No fabricated weaknesses.** Competitor gaps must be demonstrated through reproducible evaluation, customer evidence with permission, or clearly attributed public documentation.
5. **Build a narrow lead before broad coverage.** Select one customer problem and prove a material advantage before expanding the platform surface.
6. **Human accountability remains explicit.** Consequential actions require policy authorisation, traceability, safe failure behaviour, and human escalation.
7. **Customer environments are isolated.** Tenant boundaries, least privilege, data minimisation, retention controls and auditability are foundational requirements.
8. **No unsafe testing.** Competitive evaluation must use owned systems, explicit written authorisation, synthetic datasets or approved test environments. No unauthorised scanning, exploitation, credential testing or production disruption.
9. **No unsupported commercial promises.** Website and sales language must distinguish implemented, tested, operational, proposed and future capabilities.

## 3. Competitive scope

The initial benchmark covers these market capability domains. Inclusion is a research scope, not a claim that every vendor product has identical scope or that LANEVANT intends to reproduce every category.

| Domain | Evaluation question | LANEVANT target |
|---|---|---|
| Asset and attack-surface visibility | How completely and accurately can an organisation understand its digital estate? | Evidence-linked asset inventory, ownership and relationships |
| Vulnerability and exposure management | Can material exposure be prioritised in business and attack-path context? | Reproducible, context-aware prioritisation |
| Threat intelligence | Can external and internal signals be correlated into useful, sourced intelligence? | Provenance-preserving intelligence graph |
| Security monitoring and detection | Can meaningful events be detected with explainable logic and measured quality? | Testable detections, coverage and false-positive measurement |
| Investigation and response | Can an analyst understand what happened and verify the result of action? | Evidence-led case timelines and verified closure |
| Cloud and identity security | Can cloud resources, identities, permissions and dependencies be assessed coherently? | Relationship-aware identity and cloud exposure models |
| Application and AI-system security | Can application, model, agent, data and tool boundaries be assessed across their lifecycle? | AI-system and application security modelling |
| Automation and orchestration | Are actions policy-bound, reversible where possible and observable? | Governed execution with explicit authorisation |
| Continuous assurance | Can control effectiveness and remediation be evidenced over time? | Time-bound evidence and repeatable assurance |
| Customer experience and reporting | Can technical findings become clear, actionable business decisions? | Transparent, customer-specific decision experience |

## 4. Eight LANEVANT strategic pillars

### P1 — Universal Cyber Intelligence
A permissioned model of assets, identities, applications, data, infrastructure, suppliers, dependencies and trust boundaries. Each record must carry source, observation time, confidence, ownership and lifecycle state.

### P2 — Predictive Threat Intelligence
Correlate sourced indicators, behaviours, vulnerabilities and environmental context. Predictions must expose supporting evidence, uncertainty, freshness and alternative explanations. Do not present speculative inference as confirmed threat activity.

### P3 — Contextual Exposure Intelligence
Prioritise exposure using asset criticality, reachability, exploit evidence, identity privilege, business context and compensating controls. Preserve the underlying factors and calculation version so results can be reproduced.

### P4 — Governed Security Operations
Support detection, triage, investigation, recommendation and authorised response. Separate read-only analysis from state-changing actions. Enforce policy checks, approval boundaries, idempotency, action logs and post-action verification.

### P5 — Digital Environment Modelling
Maintain a versioned, time-aware model of environment components and relationships. Distinguish observed facts, inferred relationships, customer assertions and stale or disputed records.

### P6 — Continuous Security Assurance
Track control design, implementation evidence, operating evidence, test coverage, exceptions, remediation and residual risk. A control must not be labelled effective solely because a policy document exists.

### P7 — Business Risk Intelligence
Translate technical conditions into operational consequences and decision options. Make assumptions, uncertainty, business dependencies and residual risk visible.

### P8 — Exceptional Customer Experience
Provide understandable investigations, clear ownership, continuity, customer-specific context, accessible interaction, respectful escalation and evidence-backed closure.

## 5. PREMA LATTICE integration boundary

LANEVANT is the cybersecurity domain product. PREMA LATTICE is shared infrastructure. LANEVANT must consume approved PREMA contracts and must not silently create competing copies of shared platform services.

Candidate shared capabilities, subject to actual contract verification:
- governed state and workflow orchestration;
- agent and tool execution boundaries;
- organisational memory, knowledge retrieval and provenance;
- evidence records and audit trails;
- identity, policy and approval primitives;
- observability and operational health.

LANEVANT-owned domain capabilities:
- security asset and exposure ontology;
- threat and vulnerability intelligence models;
- security-specific correlation and prioritisation;
- detection logic and validation corpus;
- investigation and response domain workflows;
- security assurance models and customer-facing risk interpretation.

**Integration gate:** no implementation may claim PREMA integration until the relevant contract owner, schema/version, authorization model, failure semantics, data classification, retention, test evidence and compatibility guarantees have been identified and verified.

## 6. Competitive evaluation protocol

For every benchmark:
1. Define one customer problem, target persona and operational scenario.
2. Identify the exact Rapid7 product/version/edition or public capability being evaluated.
3. Record the source URL, access date, publication date where available, licensing assumptions and evidence quality.
4. Define an equivalent LANEVANT test scope and disclose any unavailable or unimplemented feature.
5. Use identical synthetic or explicitly authorised test data and comparable environmental assumptions.
6. Measure both quality and cost of operation: accuracy, coverage, time, analyst effort, false positives, false negatives, explainability, reliability and total workflow friction.
7. Repeat the test and preserve fixtures, scripts, raw outputs, scoring method and reviewer notes.
8. Have an independent reviewer challenge the result and identify confounders.
9. Publish only claims supported by the evidence and approved for the intended audience.

A benchmark is **not comparable** if the products were tested on materially different datasets, configurations, permissions, workloads or time windows. Mark such comparisons as inconclusive.

## 7. Delivery sequence and stage gates

| Stage | Deliverable | Exit gate |
|---|---|---|
| RCSP-001A | Competitive evidence register and product taxonomy | Sources, dates, scope and uncertainty reviewed |
| RCSP-001B | Customer problem selection and threat model | Named persona, workflow, assets, trust boundaries and abuse cases |
| RCSP-001C | Domain ontology and data contracts | Schema ownership, provenance, tenant isolation and lifecycle agreed |
| RCSP-001D | Asset and exposure intelligence vertical slice | Reproducible ingestion, relationship model and prioritisation tests |
| RCSP-001E | Threat correlation vertical slice | Sourced intelligence, freshness, confidence and explainability tests |
| RCSP-001F | Detection and investigation vertical slice | Measured detection quality and evidence-complete case timeline |
| RCSP-001G | Governed response vertical slice | Approval, idempotency, rollback/compensation and verification tests |
| RCSP-001H | Continuous assurance and customer reporting | Time-bound evidence and independently reviewed outcome |
| RCSP-001I | Controlled customer pilot | Explicit consent, operational support, security review and measured results |

No stage is complete merely because documentation or a user interface exists. Each requires implementation evidence and acceptance tests.

## 8. Initial commercial proving hypothesis

Evaluate one tightly bounded problem before attempting a universal security platform: helping a small or mid-sized organisation understand its externally observable digital assets, identify material exposure, assign ownership and verify remediation.

This is a hypothesis for discovery, not an approved service offer or a claim of current LANEVANT availability.

Selection criteria:
- painful and frequent customer problem;
- lawful, consent-based data access;
- low-cost and repeatable onboarding;
- measurable before/after outcome;
- limited integration burden;
- defensible differentiation through context, evidence and follow-through.

## 9. Non-functional requirements

- Tenant isolation and explicit customer data boundaries.
- Least-privilege identities and short-lived credentials where feasible.
- Encryption in transit and at rest where supported by the chosen infrastructure.
- Data classification, minimisation, retention and deletion controls.
- Immutable or tamper-evident audit evidence for consequential actions.
- Provenance, timestamps, confidence and versioning for intelligence records.
- Secure defaults, dependency and secret scanning, threat modelling and abuse-case tests.
- Safe degradation when external sources, storage, models or tools are unavailable.
- No fail-open behaviour for authorization, policy or uncertain action outcomes.
- Accessibility, responsive design and clear customer-facing explanations.
- Exportability and documented interfaces to reduce unnecessary vendor lock-in.

## 10. Claim and maturity vocabulary

Use these states consistently:
- **Proposed:** described but not approved.
- **Approved:** authorised design or policy decision.
- **Implemented:** code or configuration exists.
- **Tested:** defined tests have passed.
- **Verified:** evidence has been independently or reproducibly checked against acceptance criteria.
- **Operational:** deployed with ownership, monitoring, support and incident procedures.
- **Commercially proven:** customer outcomes have been measured and permissioned evidence reviewed.

Never promote a capability to a higher state based on presentation, roadmap language or a successful unit test alone.

## 11. Programme scorecard

The companion scorecard must track:
- capability coverage and evidence maturity;
- asset discovery precision/recall and freshness;
- exposure prioritisation quality and reproducibility;
- detection precision, recall and false-positive burden;
- investigation completeness and analyst effort;
- response authorization correctness and post-action verification;
- control-evidence freshness and remediation closure;
- tenant-isolation and security test results;
- availability, latency and failure recovery;
- customer time-to-understanding and time-to-remediation;
- implementation and operating cost per protected environment.

Each metric requires a definition, unit, denominator, data source, measurement window, owner, target rationale and known limitations before it can be used for competitive claims.

## 12. Immediate next engineering increment

RCSP-002 should establish the competitive evidence register and capability scorecard schema. It must separate:
- vendor-documented facts;
- independent third-party evaluations;
- customer-reported experience;
- LANEVANT test results;
- hypotheses and unresolved questions.

No score should be assigned where evidence is absent. Unknown is not zero, and a missing public feature description is not proof that a vendor lacks the capability.

## 13. Approval boundaries

This document establishes a proposed engineering direction only. It does not authorise:
- production deployment or customer data ingestion;
- active scanning or testing of third-party systems;
- creation or activation of security response automations;
- new paid infrastructure, subscriptions or material spending;
- changes to PREMA shared contracts or security policy;
- public claims of superiority, certification, service availability or operational coverage.

Those actions require their respective owners, approvals, threat models and release gates.
