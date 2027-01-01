# RCSP-007 — Explainable Exposure Prioritisation

## Objective
Produce a deterministic, explainable prioritisation index from a validated finding and a separately attributed assessment context. The output is not a probability of compromise or calibrated risk measurement.

## Scoring model (maximum 90)
- Severity: critical 40, high 30, medium 20, low 10, informational 0.
- Asset criticality: critical 20, high 15, medium 10, low 5.
- Reachability: internet_reachable 20, externally_reachable 15, internal_only 5, isolated 0.
- Evidence assessment: independently_verified 10, corroborated 7, single_source 4, unverified 0.

Priority bands: critical 72–90; high 54–71; moderate 36–53; low 0–35.

## Uncertainty and completeness
- Unknown in any scored dimension produces an unscored result with the missing dimensions listed. Unknown is never silently converted to zero.
- Finding confidence is reported separately and does not inflate or reduce the score.
- Evidence assessment is a reviewer-attested category tied to assessor and assessment references. This pure function cannot verify the reviewer, evidence authenticity or independent corroboration.
- Evidence-reference count does not increase evidence quality or score.

## Scope and safety
The function validates the finding and context, requires exact tenant and asset-reference equality, and does not mutate inputs. Synthetic fixtures only. No scanning, collection, persistence, authentication, authorisation, calibrated risk model, exploitability prediction, remediation or response automation. Tenant matching here is not an access-control boundary. No new dependencies or paid infrastructure.

## Acceptance coverage
Tests cover factor arithmetic, confidence separation, unknown handling, tenant/asset mismatch, malformed inputs, low/high bands, reviewer-attestation limitations, non-mutation, determinism, impossible dates and evidence-count invariance.

## Verification
Runtime execution remains pending until `npm test` is run in an available local environment or permitted CI.
