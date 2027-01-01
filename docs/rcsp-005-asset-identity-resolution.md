# RCSP-005 — Asset Identity Resolution

## Objective
Provide a deterministic, reviewable identity-link proposal over validated RCSP-004 evidence records without mutating source evidence or asserting authorisation.

## Matching policy
- A strong match requires exactly one observed cloud provider and exactly one observed cloud resource identifier on a record.
- Both claims must have high or medium confidence and status `observed`.
- Matching is tenant-scoped and asset-type-scoped. Provider and resource identifier values are normalised by trimming and lowercasing.
- Hostname, FQDN and IP address are weak signals only. They are reported for review and never create an automatic link.
- Disputed, stale, inferred and customer-asserted claims do not establish strong identity.
- Multiple strong values on one record, or multiple strong identities attached to the same tenant/type/asset reference, are conflicts and are excluded from groups.
- Invalid evidence records are excluded and reported with validation errors.

## Output
The pure `resolveAssetIdentities(records)` function returns sorted `groups`, `conflicts`, `unresolved` and `invalid_records`. Groups contain proposed links, not merged assets. Source records are never modified.

## Security and scope
Synthetic fixtures only. This increment adds no collection, scanning, persistence, authentication, authorisation, tenant access control, connectors, risk scoring, remediation or response automation. Tenant scoping in this pure resolver is not a substitute for an enforced authorisation boundary. No external data is queried and no new dependencies are introduced.

## Acceptance coverage
Regression tests cover exact strong matches, normalisation, tenant and asset-type isolation, weak-signal non-matching, stale/disputed exclusion, contradictory identities, invalid evidence, order determinism and non-mutation.

## Verification status
Source and tests are committed and read-back verification is required. Runtime execution remains pending until the project test suite can be run in an available local environment or permitted CI.
