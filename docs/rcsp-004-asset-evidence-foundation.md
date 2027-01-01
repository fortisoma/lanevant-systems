# RCSP-004 — Asset Evidence Foundation

**Status:** Initial executable contract and validation implementation  
**Programme:** Rapid7 Competitive Superiority Programme  
**Branch:** `engineering/rcsp-004-asset-evidence-foundation`  
**Scope:** Data contract and pure validation only. No collection, storage, network access, scanning or customer-data processing.

## 1. Objective

Establish the first executable LANEVANT cybersecurity domain primitive: a tenant-scoped asset evidence record that preserves the distinction between an asset reference, the source of an observation, when the source observed it, when LANEVANT received it, and the confidence/status of individual claims.

This is a foundation for later asset inventory and exposure intelligence. It is not an asset discovery engine or a security assessment.

## 2. Contract files

- `src/security/asset-evidence.schema.json` — JSON Schema Draft 2020-12, version 1.0.0.
- `src/security/asset-evidence.js` — dependency-free runtime validator.
- `test/security/asset-evidence.test.js` — Node built-in test suite.

## 3. Record model

Each record requires:
- a schema version and UUID evidence identifier;
- an opaque tenant identifier and asset reference;
- a controlled asset type;
- a source class, source reference and source observation timestamp;
- a collection timestamp and record-level confidence;
- between 1 and 32 bounded claims.

Claims distinguish observed, inferred, customer-asserted, disputed and stale states. Confidence is explicit and may be unknown. An inferred claim must not be silently represented as an observation.

## 4. Security and data-minimisation properties

- Unknown object properties are rejected at every defined object boundary.
- Tenant and asset references use bounded identifier syntax; they are not authorization credentials.
- Source types are allowlisted. Arbitrary scanner or connector names cannot be introduced as trusted sources.
- Observation timestamps later than collection time are rejected.
- Claims are bounded, scalar-valued and drawn from an allowlisted predicate vocabulary.
- The validator is pure and does not mutate input.
- No raw credentials, tokens, secrets, unrestricted payloads or arbitrary nested objects are accepted by the claim model.

**Important:** tenant scoping in a data record is not tenant isolation. Authorization, authenticated tenant binding, storage partitioning, query enforcement, encryption, audit, retention and deletion remain unimplemented requirements for any future service.

## 5. Deliberate non-goals

This increment does not:
- connect to cloud providers, endpoints, DNS, scanners or external intelligence feeds;
- perform active or passive discovery;
- persist evidence or establish a database;
- authenticate a customer or enforce tenant access;
- calculate exposure or risk scores;
- infer ownership, criticality or reachability;
- make any claim about LANEVANT operational readiness or Rapid7 superiority.

## 6. Acceptance criteria

- Valid synthetic records are accepted.
- Malformed identifiers, unsupported enums, invalid timestamps and unknown properties are rejected.
- Future-dated source observations are rejected.
- Claim count and value bounds are enforced.
- Input records are not mutated.
- Tests run with the repository's existing Node test runner and require no new dependency.

## 7. Next increment

RCSP-005 should add deterministic asset identity resolution and evidence reconciliation over synthetic records only. It must preserve conflicting claims rather than silently overwrite them, keep tenant identifiers isolated at the API boundary, and expose explainable merge decisions. Persistence and real integrations remain separate approval gates.
