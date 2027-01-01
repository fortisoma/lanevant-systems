# RCSP-006 — Exposure Finding & Evidence Correlation

## Objective
Introduce a versioned exposure-finding observation contract and a deterministic, provenance-linked correlation engine. This increment consumes synthetic records only.

## Contract
Each observation identifies a tenant, asset reference, finding type, title, source reference, detection time, explicit open/resolved state, severity, confidence and one or more evidence references. Severity and confidence are separate dimensions. Unknown properties and duplicate evidence references are rejected.

## Correlation policy
- Correlation key: tenant, asset reference, finding type and normalised title.
- Records are ordered by detection timestamp, then finding UUID for deterministic tie-breaking.
- First open observation is `new`; subsequent unchanged observations are `active`; changes in severity, confidence or evidence references are `changed`.
- Only an explicit `state: resolved` observation resolves a finding. Missing observations never imply resolution.
- An open observation after explicit resolution is `reopened`.
- A resolution with no prior open observation is retained as `resolved_without_prior_open`.
- Duplicate finding UUIDs are quarantined as conflicts. Invalid observations are reported and excluded.
- Correlation never crosses tenant or asset-reference boundaries. It does not merge asset identities or infer exploitability.

## Security and scope
Synthetic fixtures only. No scanning, collection, persistence, authentication, authorisation, connector integration, risk scoring, remediation or response automation. The tenant field is not an access-control mechanism. Evidence references are opaque identifiers, not proof that evidence is authentic or accessible. No new dependencies or paid infrastructure.

## Acceptance coverage
Tests cover schema validation, timestamp and property rejection, severity/confidence separation, deduplication, lifecycle transitions, explicit resolution, reopening, tenant/asset separation, duplicate IDs, invalid observations, determinism and non-mutation.

## Verification
Runtime execution remains pending until `npm test` is run in an available local environment or permitted CI. No operational capability is claimed.
