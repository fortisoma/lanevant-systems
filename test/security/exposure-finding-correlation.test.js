import test from "node:test";
import assert from "node:assert/strict";
import { validateExposureFinding } from "../../src/security/exposure-finding.js";
import { correlateExposureFindings } from "../../src/security/exposure-finding-correlation.js";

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

test("validates a well-formed synthetic finding", () => {
  assert.deepEqual(validateExposureFinding(finding()), { valid: true, errors: [] });
});

test("rejects unknown properties and invalid severity", () => {
  const result = validateExposureFinding({ ...finding(), extra: true, severity: "catastrophic" });
  assert.ok(result.errors.some((item) => item.code === "unknown_property"));
  assert.ok(result.errors.some((item) => item.path === "severity"));
});

test("rejects impossible timestamps and duplicate evidence references", () => {
  assert.ok(validateExposureFinding(finding({ detected_at: "2026-02-30T10:00:00Z" })).errors.some((item) => item.path === "detected_at"));
  assert.ok(validateExposureFinding(finding({ evidence_refs: ["same", "same"] })).errors.some((item) => item.path === "evidence_refs"));
});

test("keeps severity separate from confidence", () => {
  assert.equal(validateExposureFinding(finding({ severity: "critical", confidence: "low" })).valid, true);
});

test("correlates repeat observations and emits active state", () => {
  const later = finding({ finding_id: "8d8f3f5b-0f57-4d91-9f16-62ec4a7e8e13", detected_at: "2026-12-31T11:00:00Z" });
  const result = correlateExposureFindings([finding(), later]);
  assert.equal(result.findings.length, 1);
  assert.deepEqual(result.findings[0].events.map((event) => event.transition), ["new", "active"]);
});

test("emits changed when severity, confidence or evidence changes", () => {
  const changed = finding({ finding_id: "8d8f3f5b-0f57-4d91-9f16-62ec4a7e8e13", detected_at: "2026-12-31T11:00:00Z", severity: "critical", evidence_refs: ["evidence:002"] });
  assert.equal(correlateExposureFindings([finding(), changed]).findings[0].events[1].transition, "changed");
});

test("requires an explicit resolved observation", () => {
  const result = correlateExposureFindings([finding()]);
  assert.equal(result.findings[0].lifecycle_state, "active");
});

test("resolves only on explicit resolved observation and supports reopening", () => {
  const resolved = finding({ finding_id: "8d8f3f5b-0f57-4d91-9f16-62ec4a7e8e13", detected_at: "2026-12-31T11:00:00Z", state: "resolved" });
  const reopened = finding({ finding_id: "9d8f3f5b-0f57-4d91-9f16-62ec4a7e8e14", detected_at: "2026-12-31T12:00:00Z" });
  const result = correlateExposureFindings([reopened, resolved, finding()]);
  assert.deepEqual(result.findings[0].events.map((event) => event.transition), ["new", "resolved", "reopened"]);
  assert.equal(result.findings[0].lifecycle_state, "active");
});

test("does not correlate across tenants or assets", () => {
  const otherTenant = finding({ finding_id: "8d8f3f5b-0f57-4d91-9f16-62ec4a7e8e13", tenant_id: "tenant-demo-02" });
  const otherAsset = finding({ finding_id: "9d8f3f5b-0f57-4d91-9f16-62ec4a7e8e14", asset_ref: "asset:inventory:server-002" });
  assert.equal(correlateExposureFindings([finding(), otherTenant, otherAsset]).findings.length, 3);
});

test("reports duplicate finding identifiers as conflicts", () => {
  const result = correlateExposureFindings([finding(), finding({ asset_ref: "asset:inventory:server-002" })]);
  assert.equal(result.findings.length, 0);
  assert.equal(result.conflicts[0].reason, "duplicate_finding_id");
});

test("rejects invalid observations without dropping valid ones", () => {
  const result = correlateExposureFindings([finding({ severity: "extreme" }), finding({ finding_id: "8d8f3f5b-0f57-4d91-9f16-62ec4a7e8e13" })]);
  assert.equal(result.invalid_observations.length, 1);
  assert.equal(result.findings.length, 1);
});

test("is deterministic regardless of input order and does not mutate records", () => {
  const a = finding();
  const b = finding({ finding_id: "8d8f3f5b-0f57-4d91-9f16-62ec4a7e8e13", detected_at: "2026-12-31T11:00:00Z" });
  const before = structuredClone([a, b]);
  assert.deepEqual(correlateExposureFindings([a, b]), correlateExposureFindings([b, a]));
  assert.deepEqual([a, b], before);
});

test("rejects non-array input safely", () => {
  assert.equal(correlateExposureFindings(null).invalid_observations[0].code, "array_required");
});

test("normalises title whitespace for correlation without changing tenant or asset scope", () => {
  const differentlyFormatted = finding({
    finding_id: "8d8f3f5b-0f57-4d91-9f16-62ec4a7e8e13",
    title: "  OUTDATED   COMPONENT VERSION  ",
    detected_at: "2026-12-31T11:00:00Z"
  });
  const result = correlateExposureFindings([finding(), differentlyFormatted]);
  assert.equal(result.findings.length, 1);
  assert.equal(result.findings[0].events.length, 2);
});
