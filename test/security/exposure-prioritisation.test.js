import test from "node:test";
import assert from "node:assert/strict";
import { prioritiseExposureFinding } from "../../src/security/exposure-prioritisation.js";

const finding = (overrides = {}) => ({
  schema_version: "1.0.0",
  finding_id: "7d8f3f5b-0f57-4d91-9f16-62ec4a7e8e12",
  tenant_id: "tenant-demo-01",
  asset_ref: "asset:inventory:server-001",
  finding_type: "vulnerability",
  title: "Outdated component version",
  source_ref: "fixture:scanner:001",
  detected_at: "2026-12-31T10:00:00.000Z",
  state: "open",
  severity: "high",
  confidence: "medium",
  evidence_refs: ["evidence:001"],
  ...overrides
});

const context = (overrides = {}) => ({
  schema_version: "1.0.0",
  tenant_id: "tenant-demo-01",
  asset_ref: "asset:inventory:server-001",
  asset_criticality: "high",
  reachability: "internet_reachable",
  evidence_assessment: "corroborated",
  assessor_ref: "reviewer:001",
  assessment_ref: "assessment:001",
  assessed_at: "2026-12-31T10:30:00.000Z",
  ...overrides
});

test("produces transparent factor breakdown and deterministic score", () => {
  const result = prioritiseExposureFinding(finding(), context());
  assert.equal(result.status, "scored");
  assert.equal(result.score, 30 + 15 + 20 + 7);
  assert.equal(result.maximum_score, 90);
  assert.equal(result.priority, "high");
  assert.equal(result.factors.reachability.points, 20);
});

test("does not let confidence inflate severity or score", () => {
  const low = prioritiseExposureFinding(finding({ confidence: "low" }), context());
  const high = prioritiseExposureFinding(finding({ confidence: "high" }), context());
  assert.equal(low.score, high.score);
  assert.equal(low.uncertainty.low_or_unknown_confidence, true);
  assert.equal(high.uncertainty.low_or_unknown_confidence, false);
});

test("returns unscored when any required context dimension is unknown", () => {
  const result = prioritiseExposureFinding(finding(), context({ reachability: "unknown" }));
  assert.equal(result.status, "incomplete_context");
  assert.equal(result.score, null);
  assert.deepEqual(result.missing_dimensions, ["reachability"]);
});

test("does not score unknown finding severity", () => {
  const result = prioritiseExposureFinding(finding({ severity: "unknown" }), context());
  assert.equal(result.status, "incomplete_context");
  assert.ok(result.missing_dimensions.includes("severity"));
});

test("rejects tenant mismatch", () => {
  const result = prioritiseExposureFinding(finding(), context({ tenant_id: "tenant-demo-02" }));
  assert.equal(result.status, "scope_mismatch");
  assert.equal(result.score, null);
});

test("rejects asset mismatch", () => {
  const result = prioritiseExposureFinding(finding(), context({ asset_ref: "asset:inventory:server-002" }));
  assert.equal(result.status, "scope_mismatch");
});

test("rejects malformed input with structured errors", () => {
  const result = prioritiseExposureFinding(finding({ severity: "extreme" }), context());
  assert.equal(result.status, "invalid_input");
  assert.ok(result.errors.finding.length > 0);
});

test("scores informational severity as zero rather than treating it as missing", () => {
  const result = prioritiseExposureFinding(finding({ severity: "informational" }), context());
  assert.equal(result.status, "scored");
  assert.equal(result.factors.severity.points, 0);
});

test("lowest assessed combination yields low priority", () => {
  const result = prioritiseExposureFinding(
    finding({ severity: "low" }),
    context({ asset_criticality: "low", reachability: "isolated", evidence_assessment: "unverified" })
  );
  assert.equal(result.score, 15);
  assert.equal(result.priority, "low");
});

test("highest assessed combination yields critical priority", () => {
  const result = prioritiseExposureFinding(
    finding({ severity: "critical" }),
    context({ asset_criticality: "critical", reachability: "internet_reachable", evidence_assessment: "independently_verified" })
  );
  assert.equal(result.score, 90);
  assert.equal(result.priority, "critical");
});

test("reports reviewer attestation and does not claim cryptographic verification", () => {
  const result = prioritiseExposureFinding(finding(), context());
  assert.equal(result.uncertainty.reviewer_attested, true);
  assert.ok(result.limitations.some((item) => item.includes("not cryptographic proof")));
});

test("does not mutate supplied finding or context", () => {
  const f = finding(), c = context();
  const before = structuredClone([f, c]);
  prioritiseExposureFinding(f, c);
  assert.deepEqual([f, c], before);
});

test("is deterministic for identical inputs", () => {
  assert.deepEqual(prioritiseExposureFinding(finding(), context()), prioritiseExposureFinding(finding(), context()));
});

test("rejects invalid assessment timestamps", () => {
  const result = prioritiseExposureFinding(finding(), context({ assessed_at: "2027-02-30T10:00:00Z" }));
  assert.equal(result.status, "invalid_input");
});

test("does not use evidence-reference count as evidence quality", () => {
  const one = prioritiseExposureFinding(finding({ evidence_refs: ["evidence:001"] }), context());
  const many = prioritiseExposureFinding(finding({ evidence_refs: ["evidence:001", "evidence:002", "evidence:003"] }), context());
  assert.equal(one.score, many.score);
});
