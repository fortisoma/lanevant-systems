# LANEVANT

**Precision. Intelligence. Resilience.**

LANEVANT is an emerging cybersecurity, security engineering and intelligence organisation focused on helping protect digital environments, strengthen resilience and improve the quality of security decisions.

This repository contains the public-facing LANEVANT website.

## Website

The site is built with Vite and vanilla JavaScript, HTML and CSS. It is intentionally lightweight, responsive and dependency-minimal.

### Local development

```bash
npm ci
npm run dev
```

### Production build

```bash
npm run build
npm run preview
```

## Website principles

- Clear, evidence-conscious language.
- No invented clients, certifications, statistics or operational claims.
- Accessible, responsive interaction.
- Security-conscious defaults and minimal third-party dependencies.
- Distinguish current capability from future ambition.

## Status

The website is an initial public-facing foundation. Its positioning includes AI systems security (protecting models, applications, agents, data and integrations) and AI-assisted cybersecurity (supporting defensive analysis with human accountability). Service descriptions communicate areas of focus and intended capability; they should not be read as claims of certification, accreditation, deployment or guaranteed outcomes.

## Brand

**LANEVANT**  

Formal organisational name: LANEVANT SYSTEMS  
*Precision. Intelligence. Resilience.*

The proposed brand and cross-channel media standard is documented in [docs/brand-and-media-system.md](docs/brand-and-media-system.md). It defines LANEVANT's visual and verbal identity, original diagram principles, motion, editorial pillars, social and YouTube expression, asset governance and publication safeguards. It is a proposed operating standard, not evidence that social channels or publishing operations have launched.

---

© LANEVANT SYSTEMS. All rights reserved.

## Engineering direction

The public website is a standalone LANEVANT experience. Public pages must not expose parent-group branding, private operating structures, or unverified claims.

- Distinctive visual language built around intelligence, engineering and resilience.
- Clear separation between verified capability, intended service areas and future ambition.
- Accessible navigation, visible keyboard focus, reduced-motion support and progressive enhancement.
- No fabricated customer evidence, certifications, accreditations, service-level commitments or operational coverage.
- Contact features must not imply that an enquiry channel is live until a real destination and handling process are configured.

A production release requires a successful CI build, responsive browser testing, accessibility review, metadata/link checks, and confirmation that all public claims and contact routes are accurate.

## Interactive experience modules

The public experience includes an interactive conceptual security architecture explorer. Visitors can select Intelligence, Engineering or Resilience to explore the relationship between these disciplines. The diagram is explanatory and does not represent a deployed LANEVANT environment.

A four-question resilience reflection provides an immediate educational summary based on the visitor's selected answers. It is entirely client-side: answers are not submitted, stored or transmitted. The tool is not a security assessment, audit, certification or risk rating, and visitors are instructed not to enter sensitive or operational security information.

The interactive architecture explorer and resilience reflection are implemented as separate JavaScript modules under `src/modules/`, keeping their behaviour independently maintainable.

## Interactive capability journeys

The six capability cards open accessible, native-dialog detail panels. Each panel explains the relevant area of focus and the questions it helps an organisation frame. The content is intentionally descriptive rather than a claim that a service, certification or operational capability is currently available. The dialog can be dismissed with its close control, the native Escape behaviour, or a backdrop click.

## Engagement and public transparency

The website includes an engagement-philosophy section and a short FAQ. These explain the intended reasoning process without promising availability, deliverables, emergency response, certifications or service levels. The enquiry status is deliberately explicit: the current website does not accept or transmit enquiries. A live contact path must not be added until an authorised destination, privacy notice and handling process are configured.

The proposed implementation gate is documented in [docs/enquiry-intake-readiness.md](docs/enquiry-intake-readiness.md). It defines the approvals, data-minimisation, security, accessibility, operational and release checks required before any enquiry form is enabled. The proposed future ownership boundary between ACQUIRA acquisition and MERIDIAN CRM/customer lifecycle is documented in [docs/meridian-acquira-enquiry-routing.md](docs/meridian-acquira-enquiry-routing.md); it is not a live integration or approval to collect data. The draft, vendor-neutral event envelope and failure/security requirements are documented in [docs/enquiry-event-contract-draft.md](docs/enquiry-event-contract-draft.md); this too is design-only, not an API or approval to process data. These specifications do not make an enquiry channel live.

The FAQ uses native HTML disclosure controls to remain functional without JavaScript.

## Sector context and research framework

The sector section now provides short contextual notes to help visitors understand the kinds of dependencies and assurance questions that can differ by environment. These notes are illustrative context, not claims of sector-specific delivery experience or approved service availability.

A Research & Perspectives section establishes three future editorial themes: threat landscape, secure systems, and operational resilience. It is explicitly marked as in development; no reports, intelligence products, research output or publication cadence are claimed until material is actually produced and reviewed.

## Browser assurance

Playwright browser tests exercise the public experience in Chromium, Firefox and WebKit, including primary navigation targets, the mobile menu's keyboard and inert behaviour, capability-dialog focus restoration, reduced-motion handling, and horizontal overflow at representative viewport widths.

Run the browser suite locally with:

```bash
npx playwright install chromium firefox webkit
npm run test:e2e
```

The website quality workflow installs all three browser engines and runs the cross-browser suite alongside the static contract tests and production build. Passing automated browser tests is not a substitute for manual screen-reader testing or a final visual/content review.

## Competitive engineering programme

LANEVANT's evidence-led competitive engineering foundation is documented in:
- [RCSP-001 — Rapid7 Competitive Superiority Programme](docs/rcsp-001-competitive-superiority-programme.md): competitive scope, eight strategic pillars, PREMA LATTICE boundary, benchmark protocol, stage gates and approval boundaries.
- [RCSP-002 — Competitive Evidence Register and Scorecard Schema](docs/rcsp-002-competitive-evidence-scorecard.md): evidence provenance, comparison rules, maturity levels and criteria for substantiated superiority claims.
- [RCSP-003 — Rapid7 Product Intelligence & Capability Decomposition](docs/rcsp-003-rapid7-product-intelligence-decomposition.md): public-source product inventory, capability crosswalk, architecture observations, LANEVANT repository maturity boundary and proposed first competitive wedge.
- [RCSP-004 — Asset Evidence Foundation](docs/rcsp-004-asset-evidence-foundation.md): versioned asset evidence schema, tenant-scoped references, provenance-aware claims, strict dependency-free validator and synthetic regression tests.
- [RCSP-005 — Asset Identity Resolution](docs/rcsp-005-asset-identity-resolution.md): conservative tenant- and asset-type-scoped identity linking, weak-signal handling, conflict reporting and deterministic synthetic tests.
- [RCSP-006 — Exposure Finding & Evidence Correlation](docs/rcsp-006-exposure-finding-correlation.md): versioned finding observations, provenance references, severity/confidence separation, explicit lifecycle transitions and deterministic correlation.
- [RCSP-007 — Explainable Exposure Prioritisation](docs/rcsp-007-explainable-exposure-prioritisation.md): deterministic factor breakdown, attributed assessment context, explicit uncertainty and fail-closed handling of unknown dimensions.

These are internal engineering specifications and strategic ambitions, not evidence of implemented security capabilities or demonstrated superiority. They do not authorise customer-data ingestion, third-party scanning, production deployment, public superiority claims or additional spending.
