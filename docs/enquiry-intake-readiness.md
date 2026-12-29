# LANEVANT enquiry intake — readiness specification

**Status:** Proposed engineering gate; not an approval to collect personal data.  
**Applies to:** The public LANEVANT website and its specialist landing pages.  
**Current public behaviour:** No enquiry form is enabled. The browser-only reflection tools do not submit or persist selections.

## Decision boundary

Do not add a live name/email form, wire a submission endpoint, or describe an enquiry channel as operational until the accountable LANEVANT owner has approved the intake destination, privacy information, handling process and operational responsibility.

A visible form is not a harmless front-end-only change: once submitted, it creates a personal-data processing workflow that must have an owner and a verified destination.

## Required approvals before implementation

Record explicit approval for each item:

- [ ] **Accountable owner:** named role/person responsible for enquiries, response decisions, access reviews and escalation.
- [ ] **Destination:** approved organisation-controlled mailbox, CRM or case-management system; confirm who can access it and how access is revoked.
- [ ] **Purpose and lawful basis:** documented purpose and an appropriate UK GDPR lawful basis selected by the controller. Do not assume consent is the only or correct basis.
- [ ] **Privacy notice:** reviewed notice available before submission, identifying the controller, purpose, lawful basis, recipients/processors, retention, rights and contact route.
- [ ] **Retention:** defined retention period and deletion process covering the primary store, exports, notifications and backups where applicable.
- [ ] **Processors and transfers:** approved providers, contracts/terms, data locations and any international-transfer safeguards.
- [ ] **Operational handling:** acknowledgement wording, triage ownership, response expectations, escalation and a process for misdirected or sensitive submissions.

No personal email address, mailbox, CRM account, API key, webhook or production secret may be inferred or invented. The proposed target ownership model is ACQUIRA for acquisition and MERIDIAN for the canonical CRM/customer lifecycle; this remains a proposed architecture, not evidence that either system has a production-ready intake interface. See [meridian-acquira-enquiry-routing.md](meridian-acquira-enquiry-routing.md). HubSpot is not selected by this proposal.

## Minimum data design

Start with the smallest useful set:

- Name — only if an identifiable contact is operationally necessary.
- Work email — only if a reply by email is required.
- Organisation — optional unless it is necessary to route or understand the enquiry.
- Message — optional and bounded; provide a clear warning not to include passwords, access tokens, personal records, vulnerability details, incident artefacts or other sensitive security information.

Do not collect telephone numbers, job titles, budgets, IP ranges, credentials, attachments or detailed security findings by default. Add a field only where its purpose, necessity, handling and retention have been approved.

Do not pre-tick marketing consent. Any separate marketing permission must be optional, specific, unbundled from the enquiry and recorded in a way that can be evidenced and withdrawn.

## Security and implementation requirements

Before enabling submission, the implementation must demonstrate:

1. **Transport and endpoint:** HTTPS-only submission to an approved, organisation-controlled endpoint. No secrets or provider credentials in browser code.
2. **Server-side validation:** enforce field types, length limits, encoding and content handling on the server. Client-side validation is usability only.
3. **Abuse controls:** rate limiting, request-size limits, spam/automation controls and safe failure behaviour. Avoid exposing whether an email address or person exists.
4. **Output safety:** encode untrusted content in notifications and internal views; never render submitted HTML as trusted markup.
5. **Access control:** least-privilege access, named ownership, access logging where proportionate, and a revocation procedure.
6. **Data protection:** no unnecessary analytics, advertising pixels, session replay or third-party form scripts on the intake path. Do not put submitted personal data in URLs, client logs or analytics events.
7. **Resilience:** bounded retries, duplicate handling, clear failure states and a monitored destination. Never display a success message unless the endpoint confirms acceptance.
8. **Incident readiness:** documented route for suspected disclosure, misdelivery, abuse or endpoint compromise.
9. **Accessibility:** labelled controls, keyboard operation, accessible validation/error summaries, clear required/optional states and usable confirmation/failure messages.
10. **Deletion and verification:** test the complete retention/deletion path, including downstream copies and provider-held records within the agreed scope.

A CAPTCHA or third-party anti-spam service is not automatically approved; assess privacy, accessibility, provider terms and data flows before selection.

## Required verification before release

- [ ] Contract tests confirm only approved fields are accepted and size limits are enforced server-side.
- [ ] Automated tests cover valid, invalid, oversized, malformed, duplicate, throttled and unavailable-endpoint cases.
- [ ] Tests confirm no personal data appears in URLs, analytics payloads, browser storage or application logs.
- [ ] Security review covers injection, header/content handling, abuse controls, access permissions and secret handling.
- [ ] Accessibility tests cover labels, keyboard flow, error announcement and success/failure feedback.
- [ ] Privacy notice, retention schedule and operational owner are published/recorded and match the deployed behaviour.
- [ ] A real end-to-end test is completed with test data and the approved recipient confirms receipt.
- [ ] A disable/rollback mechanism is verified.

## Release gate

The form remains **disabled** until all approval and verification items above are complete. A draft UI, local mock, or successful build does not satisfy this gate and must not be represented as a functioning enquiry channel.

Any later implementation should be delivered as a separately reviewable change with its own tests and explicit production approval. This specification is an engineering checklist, not legal advice or a substitute for the controller's privacy review.
