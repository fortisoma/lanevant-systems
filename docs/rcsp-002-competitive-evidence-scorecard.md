# RCSP-002 — Competitive Evidence Register and Scorecard Schema

**Status:** Proposed measurement specification  
**Depends on:** [RCSP-001](./rcsp-001-competitive-superiority-programme.md)  
**Purpose:** Make every competitive statement traceable, comparable and reproducible.

## 1. Evidence record

Every evidence item must contain the following fields. A field may be explicitly unknown where it cannot be established; it must not be silently guessed.

| Field | Requirement |
|---|---|
| evidence_id | Stable unique identifier |
| subject | Vendor, product, capability or LANEVANT component |
| capability_domain | Controlled domain from RCSP-001 |
| evidence_class | Vendor documentation, independent evaluation, customer report, LANEVANT test, hypothesis |
| claim | One concise, falsifiable statement |
| source_uri | Exact source or internal evidence location |
| source_published_at | Publication date, if known |
| observed_at | Date the evidence was retrieved or test performed |
| product_version | Version, edition, tier or configuration, if applicable |
| test_environment | Dataset, topology, workload and relevant configuration |
| method | How the observation was produced |
| result | Observation or measured value |
| unit | Explicit unit for numeric results |
| limitations | Known confounders, missing data and scope restrictions |
| confidence | High, medium, low or unassessed, with rationale |
| reviewer | Named accountable reviewer or role |
| review_state | Draft, reviewed, challenged, accepted, rejected, superseded |
| supersedes | Prior evidence identifier, where applicable |

## 2. Evidence classes

### A — Vendor-documented fact
A capability, limitation, product description or configuration explicitly described by the vendor. Record the exact product, edition and date. Marketing language is not proof of measured performance.

### B — Independent third-party evaluation
A reproducible evaluation from a source independent of the vendor and LANEVANT. Record sponsorship, methodology, sample, conflicts and date.

### C — Customer-reported experience
A customer statement or review. Preserve attribution and context where permission allows. Do not generalise one report into a universal product weakness.

### D — LANEVANT test result
A repeatable test with fixtures, scripts, environment, raw outputs and reviewer. Record the maturity state of the tested LANEVANT capability.

### H — Hypothesis
A question or proposition requiring evidence. Hypotheses must never be represented as findings.

## 3. Capability scorecard

Each domain is evaluated on separate dimensions. Do not collapse them into one score until the evidence is comparable and the weighting has been approved.

| Dimension | What is evaluated | Example measurement |
|---|---|---|
| Functional coverage | Whether the defined workflow is supported | Acceptance criteria passed / total |
| Accuracy | Correctness of findings | Precision, recall, error rate |
| Context | Use of environment and business relationships | Correctly resolved context cases |
| Explainability | Ability to trace a result to evidence | Evidence-complete result rate |
| Freshness | Age and update reliability of data | Median and p95 observation age |
| Reliability | Consistent behaviour under normal and failure conditions | Successful runs, recovery time |
| Safety | Correct enforcement of authorization and policy | Unauthorized action attempts blocked |
| Operability | Effort to deploy, maintain and investigate | Setup time, analyst minutes |
| Customer outcome | Improvement in the target workflow | Time-to-understanding/remediation |
| Cost | Total operating burden | Cost per asset/workflow/environment |

## 4. Comparison rules

1. Compare equivalent product tiers and configurations where possible.
2. Use the same scenario, dataset, ground truth and measurement window.
3. Report sample size and confidence intervals where statistical inference is appropriate.
4. Separate vendor claims from independently measured results.
5. Treat unavailable or unverified data as **Unknown**, not zero.
6. Mark materially non-equivalent tests **Not comparable**.
7. Do not rank products on a dimension without an approved metric and adequate evidence.
8. Preserve raw observations so results can be recalculated when scoring rules change.
9. Re-test after material product, configuration, data or methodology changes.
10. Record negative and inconclusive findings as carefully as positive ones.

## 5. Maturity scale

| Level | Name | Minimum evidence |
|---|---|---|
| 0 | Unknown | No adequate evidence |
| 1 | Described | Scope and acceptance criteria documented |
| 2 | Implemented | Working implementation identified |
| 3 | Tested | Repeatable automated/manual tests pass |
| 4 | Verified | Independent or reproducible acceptance review |
| 5 | Operational | Monitoring, ownership, support and incident handling active |
| 6 | Outcome-proven | Permissioned customer outcome measured over a defined period |

Maturity is not a competitor score. Apply it to LANEVANT capabilities and retain a separate evidence-confidence assessment for competitor observations.

## 6. Superiority decision

A LANEVANT superiority claim for a domain is permitted only when:
- the target customer problem and acceptance criteria were defined before testing;
- the comparator product, tier and configuration are identified;
- datasets and test conditions are sufficiently equivalent;
- the result is repeated and independently reviewed;
- uncertainty and limitations are published alongside the result;
- security, privacy and legal review approve the proposed claim;
- the LANEVANT capability is at least **Verified** for the tested scope;
- no material safety, reliability or operating-cost regression is concealed.

A domain can be marked:
- **Not assessed**
- **Evidence insufficient**
- **Not comparable**
- **Parity demonstrated**
- **LANEVANT advantage demonstrated**
- **LANEVANT disadvantage observed**

Avoid an aggregate “beats Rapid7” score unless all included domains have approved, defensible weights and comparable evidence. Even then, publish the domain-level results and methodology.

## 7. Initial register template

Copy this row for each evidence item:

| evidence_id | domain | class | claim | source/test | observed_at | product/version | result/unit | limitations | confidence | review_state |
|---|---|---|---|---|---|---|---|---|---|---|
| TBD | TBD | H | TBD | TBD | TBD | TBD | TBD | TBD | Unassessed | Draft |

## 8. Governance

- The domain owner is accountable for evidence completeness.
- A reviewer independent of the implementation challenges methodology and interpretation.
- Security/privacy/legal review is required before public disclosure or customer-data use.
- Material changes to scoring rules require a version increment and re-evaluation of affected comparisons.
- Evidence must be retained according to an approved retention policy and must not contain customer secrets or unnecessary personal data.
- No evidence record authorises active testing of a third-party environment.

## 9. Initial acceptance criteria

RCSP-002 is ready for implementation when:
- a controlled capability-domain vocabulary exists;
- evidence classes and maturity states are unambiguous;
- unknown and non-comparable states are representable;
- each metric has a definition and denominator;
- evidence provenance and reviewer accountability are mandatory;
- the review process prevents unsupported public superiority claims.
