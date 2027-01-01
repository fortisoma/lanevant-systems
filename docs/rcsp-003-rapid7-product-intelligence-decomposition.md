# RCSP-003 — Rapid7 Product Intelligence & Capability Decomposition

**Status:** Research specification; public-source inventory  
**Observed:** 2027-01-01  
**Depends on:** RCSP-001 and RCSP-002  
**Branch:** `engineering/rcsp-003-rapid7-product-decomposition`  
**Evidence class:** A — vendor-documented facts, unless otherwise stated  
**Scope:** Publicly documented Rapid7 portfolio and capabilities. This is not a hands-on product evaluation.

## 1. Executive finding

Rapid7 must be treated as a connected cybersecurity portfolio rather than a single vulnerability-management or SIEM product. Its current public product catalogue spans exposure management, attack-surface management, vulnerability management, cloud and application security, detection and response, digital risk protection, penetration testing and automation. Rapid7's documentation additionally describes threat-intelligence, SIEM, agent/sensor, GRC and managed-service capabilities.

Rapid7 describes the Command Platform as a central location for product access and administrative functions. Exposure Command combines several exposure capabilities, while the wider portfolio integrates products and external tools. This creates a competitive system-level benchmark: individual features, data flows, integration breadth, deployment effort, operational workflows and outcome evidence must all be assessed.

**Important limitation:** Vendor product pages establish what Rapid7 says a product does. They do not independently establish accuracy, efficacy, customer outcomes, comparative superiority or every feature available in every product tier. No Rapid7 weakness is asserted in this document.

## 2. Source register

All sources below are official Rapid7 pages or documentation. URLs were reviewed on 2027-01-01. Product names, packaging and feature availability may change; re-check before external publication or a formal benchmark.

| Source ID | Source | Principal use |
|---|---|---|
| R7-S01 | https://www.rapid7.com/products/ | Current public product catalogue and product groupings |
| R7-S02 | https://www.rapid7.com/products/command/attack-surface-management-asm/ | Surface Command capabilities and package descriptions |
| R7-S03 | https://www.rapid7.com/products/command/exposure-management/ | Exposure Command context, prioritisation, integrations and packages |
| R7-S04 | https://www.rapid7.com/products/insightvm/ | InsightVM's role within Exposure Command |
| R7-S05 | https://www.rapid7.com/products/insightcloudsec/ | Cloud, identity, configuration, compliance and remediation capabilities |
| R7-S06 | https://www.rapid7.com/products/insightappsec/ | Dynamic application security testing |
| R7-S07 | https://help.rapid7.com/ | Product and service taxonomy, including Incident Command, Threat Command, InsightIDR, InsightConnect, Intelligence Hub, sensors and services |
| R7-S08 | https://docs.rapid7.com/insight/ | Command Platform administration, product access, authentication and API-key management |
| R7-S09 | https://docs.rapid7.com/insight/product-apis/ | Public API capability inventory |
| R7-S10 | https://documentation.rapid7.com/exposure-command/quick-start-guide.htm | Exposure Command components and onboarding sequence |
| R7-S11 | https://docs.rapid7.com/insightvm/ | InsightVM scanning, asset organisation and reporting |
| R7-S12 | https://docs.rapid7.com/insightidr/rapid7-products/ | Product integrations and cross-product enrichment |

## 3. Portfolio decomposition

### 3.1 Command Platform — portfolio administration and navigation

**Documented scope**
- Central location to access Rapid7 products.
- Platform and product user administration.
- User authentication settings, including SSO/MFA configuration.
- Company-level settings and product access requests.
- Platform API key generation and agent administration.

**Competitive implications**
- Benchmark account onboarding, identity lifecycle, tenant administration, role granularity, audit visibility, API governance and cross-product navigation.
- Do not confuse a unified navigation/admin experience with a unified underlying data model; the latter requires separate evidence.

**LANEVANT evaluation questions**
- Can a customer understand which identities, integrations and permissions can access each data source?
- Are connector credentials scoped, rotated and revocable?
- Can administrative changes be reconstructed from tamper-evident evidence?
- Does a customer have a clear view of data provenance, retention and deletion?

### 3.2 Surface Command — attack surface management

**Documented scope**
- Internal and external asset visibility and inventory.
- Asset context, enrichment and relationships.
- Attack-surface monitoring and exposure dashboards.
- Blast-radius and attack-path perspective.
- Integrations and automation-oriented workflows.

**Competitive implications**
- This is a direct benchmark for LANEVANT's universal cyber intelligence and digital environment modelling pillars.
- Asset discovery quality, deduplication, ownership resolution, relationship accuracy, observation freshness and coverage gaps require hands-on tests.

**LANEVANT evaluation questions**
- Can every asset assertion be traced to its source and observation time?
- Are asset identity merges reversible and explainable?
- Are ownership and business criticality confirmed, inferred or unknown?
- Can stale, conflicting and disputed records be represented without hiding uncertainty?

### 3.3 Exposure Command — exposure management and prioritisation

**Documented scope**
- Combines attack-surface visibility with vulnerability, cloud and application context according to package.
- Prioritises exposures using exploit likelihood, reachability, severity and business context.
- Includes remediation workflows, reporting, policy/compliance checks and automation capabilities.
- Public material describes third-party data enrichment and a broad integration ecosystem.

**Competitive implications**
- Benchmark the quality and explainability of prioritisation, not just the presence of a risk score.
- Distinguish Exposure Command Essentials from Ultimate and validate exact entitlements before comparison.
- Evaluate whether a recommendation is reproducible from its inputs and scoring-model version.

**LANEVANT evaluation questions**
- Can the customer see why one exposure outranks another?
- Are exploit evidence, reachability, privilege, asset criticality and compensating controls individually visible?
- Does the ranking change predictably when evidence changes?
- Can the platform explain why a finding is not prioritised?

### 3.4 InsightVM / Nexpose — vulnerability management

**Documented scope**
- Vulnerability discovery through scan engines and agents.
- Scan sites, templates, schedules and asset groups.
- Vulnerability and policy assessment.
- Remediation prioritisation and reporting.
- Integration with other Rapid7 capabilities.

**Competitive implications**
- Benchmark scan coverage, safe scanning controls, asset attribution, vulnerability validation, false-positive handling, remediation workflow and reporting.
- Do not equate vulnerability detection with complete exposure management.

**LANEVANT evaluation questions**
- Which customer-authorised asset sources can be ingested without active scanning?
- How are duplicate, disputed, stale and remediated findings handled?
- Can evidence be revalidated without causing disruption?
- Are scanner scope, rate, schedule and exclusions transparent and auditable?

### 3.5 InsightCloudSec — cloud-native application protection

**Documented scope**
- Multi-cloud and container visibility.
- Cloud configuration and compliance monitoring.
- Identity and entitlement risk analysis.
- Sensitive-data discovery.
- Infrastructure-as-code security.
- Risk prioritisation and automated remediation.

**Competitive implications**
- Benchmark breadth of supported cloud services, permissions required, discovery latency, policy coverage, identity graph quality, misconfiguration detection and remediation safety.
- Distinguish agentless collection, event-driven collection and periodic collection; do not assume they have equivalent freshness.

**LANEVANT evaluation questions**
- Can cloud relationships be modelled across principal, role, resource, data and trust boundary?
- Are excessive privileges and toxic combinations explained with evidence?
- Can the customer simulate a proposed policy change before applying it?
- Is remediation dry-run, approved, reversible and verified?

### 3.6 InsightAppSec — application security testing

**Documented scope**
- Dynamic application security testing for modern web applications and APIs.
- Scan configuration, scheduling and on-premises scan engine options.
- Vulnerability details, reporting and developer-oriented remediation context.
- Attack Replay and integrations with development workflows.

**Competitive implications**
- Benchmark application coverage, authenticated test support, API discovery, scan safety, finding validation, reproducibility and developer handoff.
- Application testing is not equivalent to source-code analysis or a full software supply-chain programme.

**LANEVANT evaluation questions**
- Can an application and API inventory be linked to owners, environments and data classifications?
- Can findings be traced to request/response evidence and retested safely?
- Are test boundaries and production exclusions enforced?
- Can AI-enabled application and agent tool boundaries be modelled without claiming complete coverage?

### 3.7 Incident Command / InsightIDR — detection, SIEM and response

**Documented scope**
- Security event and log search.
- Detection and investigation workflows.
- User and asset behaviour context.
- Threat indicator management.
- Investigation management and incident response.
- Product integrations that enrich incident context with vulnerability and cloud information.

**Competitive implications**
- Benchmark telemetry coverage, parsing quality, detection logic, investigation completeness, alert fidelity, retention, query performance and analyst workflow.
- Product names and packaging have evolved; validate the exact current offering and migration/entitlement boundaries.

**LANEVANT evaluation questions**
- Can every alert be reconstructed from raw source evidence and a versioned detection rule?
- Are false positives, false negatives and coverage gaps measured?
- Can the analyst see why an event was correlated to a particular identity or asset?
- Does closure require evidence and an explicit outcome, rather than only a state transition?

### 3.8 Threat Command — digital risk protection

**Documented scope**
- External threat and digital risk identification, investigation and mitigation.
- Public materials position it around external threats to an organisation.

**Competitive implications**
- Benchmark source coverage, identity/brand exposure discovery, validation quality, takedown/mitigation workflow, false-positive handling and response coordination.
- Confirm the exact current product packaging and service boundaries before detailed comparison.

**LANEVANT evaluation questions**
- Can an external finding be validated and tied to a customer-owned asset or identity?
- Is source confidence, collection method and timestamp visible?
- Are takedown or mitigation recommendations distinguished from actions actually completed?

### 3.9 Intelligence Hub — threat intelligence

**Documented scope**
- Rapid7 documentation describes connecting threat data, telemetry and detections to identify patterns and support security decisions.

**Competitive implications**
- Benchmark intelligence source provenance, entity resolution, freshness, confidence, contextual correlation and analyst usefulness.
- Public product taxonomy alone is not sufficient to establish depth of collection or predictive accuracy.

**LANEVANT evaluation questions**
- Can every intelligence assertion be traced to an original source?
- Are source reliability, recency, confidence and contradictory evidence represented?
- Can a customer distinguish an observed indicator from an inferred association or prediction?

### 3.10 InsightConnect — security automation

**Documented scope**
- Security workflow automation.
- Public API documentation includes importing custom plugins, executing active workflow versions and retrieving job information.

**Competitive implications**
- Benchmark connector breadth, workflow authoring, execution isolation, secret handling, approval controls, idempotency, retries, observability and recovery.
- Workflow execution capability alone does not establish safe autonomy.

**LANEVANT evaluation questions**
- Are read-only and state-changing tools separated?
- Is every consequential action policy-checked and attributable?
- Are retries idempotent and uncertain outcomes reconciled?
- Can actions be cancelled, compensated or escalated safely?

### 3.11 Metasploit — penetration testing and validation

**Documented scope**
- Rapid7 positions Metasploit as a penetration-testing framework for identifying and validating weaknesses.

**Competitive implications**
- This is a specialist validation and security-testing domain, not a direct substitute for continuous asset intelligence or managed detection.
- Any future LANEVANT validation capability requires a separate explicit authorisation model and safe test environment.

### 3.12 Agents, network sensors and supporting components

Rapid7 documentation describes endpoint agents and network sensors as data-collection components.

**Competitive implications**
- Benchmark installation footprint, privilege, supported environments, update integrity, data minimisation, network impact, offline behaviour, health reporting and uninstall/revocation.
- Sensor presence must not be mistaken for complete telemetry coverage.

### 3.13 Managed services and specialist offerings

Rapid7's public documentation also lists managed threat services, managed services, cloud risk services and government-focused offerings.

**Competitive implications**
- Product-only comparisons would omit human analyst capacity, onboarding, incident escalation, service operations, customer success and specialist expertise.
- Separate software capability from service-delivery capability in every benchmark.

## 4. Capability-to-product crosswalk

This crosswalk is a research index, not a score or judgement of product quality.

| Capability domain | Relevant Rapid7 products / offerings |
|---|---|
| Asset discovery and external attack surface | Surface Command |
| Vulnerability discovery and remediation | InsightVM, Nexpose, Exposure Command |
| Exposure correlation and prioritisation | Exposure Command, Surface Command, InsightVM |
| Cloud and container security | InsightCloudSec, Exposure Command |
| Identity and entitlement risk | InsightCloudSec, Exposure Command |
| Application and API security testing | InsightAppSec, Exposure Command |
| SIEM, event search and detection | Incident Command, InsightIDR |
| Digital risk protection | Threat Command |
| Threat intelligence | Intelligence Hub, Threat Command |
| Security workflow automation | InsightConnect |
| Penetration testing and validation | Metasploit |
| Endpoint and network telemetry | Rapid7 Agent, Insight Network Sensor |
| Governance and compliance | InsightCloudSec, Cyber GRC, Exposure Command |
| Managed detection and response | Managed Threat Complete / MDR offerings |
| Platform administration and integrations | Command Platform and product APIs |

## 5. Publicly documented integration and architecture observations

The following are supported observations, not a reverse-engineered internal architecture:

1. Rapid7 documents the Command Platform as a central product access and administration point.
2. Rapid7 describes Exposure Command as combining multiple exposure-related capabilities, with packaging differences.
3. Rapid7 describes cross-product enrichment, including vulnerability, SIEM and cloud-security integrations.
4. Rapid7 publishes product API documentation for selected operations across products.
5. Rapid7 describes a deployment sequence for Exposure Command that includes setup of its component capabilities and subsequent validation.

**Not established by public evidence in this review:**
- Internal service topology, database architecture, event-bus design or model-serving stack.
- Complete API coverage, API limits or contractual entitlements.
- Exact telemetry retention, processing latency or global data residency for every tier.
- Detection precision/recall or vulnerability discovery accuracy under controlled conditions.
- Actual operating cost or customer outcomes under equivalent test conditions.

Do not infer these details from marketing diagrams.

## 6. Initial LANEVANT repository maturity observation

The inspected LANEVANT repository baseline is a Vite-based, vanilla JavaScript, HTML and CSS public website. Its package manifest declares Vite and Playwright as development dependencies and exposes website build, contract-test and browser-test scripts.

Within this repository baseline, the reviewed evidence establishes a public experience and browser assurance, **not a deployed cybersecurity data plane**. No security ingestion backend, asset graph service, vulnerability scanner, SIEM pipeline, threat-intelligence feed processor or response engine was established by the files inspected for this increment.

This is a repository-scoped evidence statement only. It does not assert that no separate PREMA or LANEVANT engineering work exists elsewhere.

**Maturity conclusion:** the product-engineering capabilities in the crosswalk remain **Unknown / Not evidenced in this repository** until implementation and test evidence is linked.

## 7. LANEVANT opportunity map — hypotheses to test

These are candidate differentiation hypotheses, not proven Rapid7 deficiencies.

| Candidate | Proposed LANEVANT differentiation | Evidence required |
|---|---|---|
| Evidence provenance | Every finding, relationship and recommendation carries source, timestamp, confidence and version | Provenance completeness and reproducibility tests |
| Explainable prioritisation | Expose all risk factors and why a finding ranks where it does | Analyst agreement and ranking stability study |
| Uncertainty-aware intelligence | Keep observed, inferred, predicted, disputed and stale information distinct | Adversarial data-quality tests |
| Verified remediation | Require evidence that a change occurred and the exposure is no longer present | Before/after verification fixtures |
| Customer-specific environment model | Model customer assets, identities, dependencies and business context | Relationship accuracy and customer validation |
| Governed action | Policy-bound, approved, attributable and reconciled actions | Authorization, retry, failure and audit tests |
| Lightweight onboarding | Start from customer-provided inventory and approved read-only integrations | Time-to-first-use and connector burden |
| Transparent customer experience | Show evidence, ownership, uncertainty, next action and closure state | Usability studies and task-completion metrics |

## 8. Recommended first competitive wedge

Do not attempt to reproduce the full Rapid7 portfolio. Select one narrow, valuable workflow where LANEVANT can build credible evidence quickly.

**Proposed wedge:** customer-authorised asset and exposure intelligence with evidence-backed remediation verification.

Initial workflow:
1. Customer supplies an asset inventory or explicitly authorises a read-only source integration.
2. LANEVANT normalises assets and preserves the source and observation timestamp.
3. The system identifies duplicates, missing ownership, stale records and relationship uncertainty.
4. Approved vulnerability/exposure evidence is associated with the relevant assets.
5. A transparent prioritisation model explains why a finding matters.
6. The customer assigns an owner and records an approved remediation action.
7. A later authorised evidence refresh verifies whether the exposure remains.
8. The customer receives an auditable before/after record.

This first wedge does not require LANEVANT to operate an internet scanner, endpoint agent, SIEM or autonomous response engine. Any active scanning, production connector, customer data ingestion or state-changing integration remains subject to separate approval and security review.

## 9. Benchmark work still required

The next research increments should be:
- **RCSP-004:** Capability-by-capability evidence matrix, with exact product edition, source, evidence class, maturity and unresolved questions.
- **RCSP-005:** LANEVANT target domain ontology and initial asset/exposure evidence contracts.
- **RCSP-006:** Safe synthetic benchmark corpus and reproducible test scenarios.
- **RCSP-007:** Architecture decision record for the first LANEVANT vertical slice, including PREMA contract dependencies and explicit non-goals.

Hands-on competitive testing must use licensed access, synthetic fixtures or customer-authorised environments. No third-party scanning or exploitation is authorised by this research.

## 10. Acceptance criteria

RCSP-003 is complete as a research specification when:
- Rapid7's public portfolio is decomposed into product/capability domains.
- Product packaging and capability claims are linked to official sources.
- Vendor-documented facts are distinguished from hypotheses.
- Publicly documented integration observations are separated from unknown internal architecture.
- LANEVANT's repository-scoped maturity is stated without overclaiming.
- A narrow first competitive wedge and follow-on research sequence are defined.
- No unsupported superiority or competitor-weakness claim is made.

## 11. Source URLs

- Rapid7 product catalogue: https://www.rapid7.com/products/
- Surface Command: https://www.rapid7.com/products/command/attack-surface-management-asm/
- Exposure Command: https://www.rapid7.com/products/command/exposure-management/
- InsightVM: https://www.rapid7.com/products/insightvm/
- InsightCloudSec: https://www.rapid7.com/products/insightcloudsec/
- InsightAppSec: https://www.rapid7.com/products/insightappsec/
- Rapid7 documentation hub: https://help.rapid7.com/
- Command Platform: https://docs.rapid7.com/insight/
- Product APIs: https://docs.rapid7.com/insight/product-apis/
- Exposure Command quick start: https://documentation.rapid7.com/exposure-command/quick-start-guide.htm
- InsightVM documentation: https://docs.rapid7.com/insightvm/
- InsightIDR product integrations: https://docs.rapid7.com/insightidr/rapid7-products/
