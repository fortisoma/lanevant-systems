# LANEVANT enquiry routing — proposed MERIDIAN / ACQUIRA alignment

**Status:** Proposed target architecture; not implemented, approved for production, or independently verified.  
**Scope:** Future handling of voluntary enquiries submitted through LANEVANT public pages.

## Architectural ownership

The proposed group architecture separates acquisition from the ongoing commercial relationship:

- **ACQUIRA** owns acquisition activity: prospect discovery, targeting, lead intelligence, acquisition execution, qualification, conversion support and acquisition analytics.
- **MERIDIAN** owns the canonical commercial relationship: CRM records, qualified leads, opportunities, sales lifecycle, customer records, onboarding, retention, expansion, referrals and revenue operations.
- **LANEVANT** owns the accuracy of its public messaging, the purpose of its enquiries, the initial context supplied by a visitor, and the operational responsibility for responding to LANEVANT enquiries.
- **PREMA LATTICE** may provide shared governed infrastructure, but must not create a second CRM or blur the ownership boundaries above.

This is the preferred architectural direction based on the wider proposed FORTISOMA operating model. It does not establish that MERIDIAN or ACQUIRA currently has a production-ready intake endpoint, data model, privacy configuration, or operational team.

## Proposed flow

1. A visitor voluntarily submits a minimal enquiry through an explicitly enabled LANEVANT form.
2. A governed intake boundary validates and protects the submission. No browser-side secrets or direct writes to internal systems are permitted.
3. ACQUIRA may receive the minimum permitted acquisition context needed for qualification and routing.
4. A qualified commercial lead and its provenance are created or updated in MERIDIAN, which remains the canonical CRM and relationship record.
5. MERIDIAN owns subsequent opportunity, customer lifecycle, retention and referral records.
6. Any cross-system exchange uses documented, authenticated, least-privilege interfaces with idempotency, auditability, deletion propagation and explicit field ownership.

The exact sequence, event contract and system-of-record boundaries require architecture review before implementation. Do not create parallel lead/customer records in separate CRMs.

## Data minimisation and privacy

- Anonymous page visits and content interactions must not create identifiable CRM or acquisition records.
- Do not transmit browser-only checklist selections; they are currently local reflections and must remain so unless a separately approved purpose and design is established.
- Collect only fields shown to be necessary for responding to an enquiry. Name, work email, organisation and a bounded message are candidates, not an automatically approved schema.
- Do not collect credentials, access tokens, detailed vulnerabilities, incident artefacts, customer records, attachments or sensitive security information through a general enquiry form.
- Purpose, controller, lawful basis, privacy notice, retention, processors, access, international transfers and data-subject handling must be reviewed before activation.
- Any separate marketing permission must be optional, specific, unbundled and recorded as evidence; it must not be a condition of making an enquiry.

## Explicit non-decisions

- HubSpot is not selected as LANEVANT's canonical CRM or enquiry destination by this proposal.
- No mailbox, CRM tenant, endpoint, webhook, provider, credential or secret is approved or configured here.
- No current production capability is implied for MERIDIAN or ACQUIRA.
- No form, submission API, tracking pixel or personal-data capture is authorised by this document.

## Implementation gates

Before engineering a live path, obtain explicit approval for:

1. Named LANEVANT enquiry owner and response/escalation process.
2. MERIDIAN and ACQUIRA readiness, accountable system owners and confirmed canonical record ownership.
3. Authenticated interface contracts, field mapping, idempotency, failure handling, audit events and deletion propagation.
4. Controller, purpose, lawful basis, privacy notice, retention schedule, processor terms and any transfer safeguards.
5. Endpoint security, server-side validation, abuse controls, access controls, monitoring, incident handling and rollback.
6. End-to-end tests using synthetic data, confirmed receipt by the accountable recipient, and a separately approved release.

Until these gates are met, the public website must continue to state that formal enquiries are not open and must not display a functioning form.

This document records an architectural direction for review. It is not a legal determination, a production integration specification, or approval to process personal data.
