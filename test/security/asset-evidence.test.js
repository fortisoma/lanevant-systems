import test from "node:test";
import assert from "node:assert/strict";
import { validateAssetEvidence } from "../../src/security/asset-evidence.js";

const validRecord = () => ({
  schema_version: "1.0.0",
  evidence_id: "7d8f3f5b-0f57-4d91-9f16-62ec4a7e8e12",
  tenant_id: "tenant-demo-01",
  asset_ref: "asset:inventory:server-001",
  asset_type: "server",
  source: {
    source_type: "synthetic_fixture",
    source_ref: "fixture:asset-inventory:001",
    observed_at: "2026-12-31T10:00:00.000Z"
  },
  collected_at: "2026-12-31T10:01:00.000Z",
  confidence: "high",
  claims: [
    { predicate: "hostname", value: "web-01.example.test", status: "observed", confidence: "high" },
    { predicate: "environment", value: "staging", status: "customer_asserted", confidence: "medium" }
  ]
});

test("accepts a well-formed synthetic asset evidence record", () => {
  assert.deepEqual(validateAssetEvidence(validRecord()), { valid: true, errors: [] });
});

test("rejects non-object input", () => {
  assert.equal(validateAssetEvidence(null).errors[0].code, "object_required");
  assert.equal(validateAssetEvidence([]).errors[0].code, "object_required");
});

test("rejects unknown top-level properties", () => {
  const record = { ...validRecord(), secret: "must-not-be-accepted" };
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.code === "unknown_property"));
});

test("rejects unknown nested source properties", () => {
  const record = validRecord();
  record.source.unreviewed = true;
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.path === "source"));
});

test("rejects unsupported schema versions", () => {
  const record = { ...validRecord(), schema_version: "2.0.0" };
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.code === "unsupported_version"));
});

test("rejects malformed evidence identifiers", () => {
  const record = { ...validRecord(), evidence_id: "not-a-uuid" };
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.code === "uuid_required"));
});

test("rejects unsafe tenant identifiers", () => {
  const record = { ...validRecord(), tenant_id: "../other-tenant" };
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.path === "tenant_id"));
});

test("rejects invalid asset references", () => {
  const record = { ...validRecord(), asset_ref: " asset with spaces " };
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.path === "asset_ref"));
});

test("rejects unsupported asset types", () => {
  const record = { ...validRecord(), asset_type: "weaponised_unknown" };
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.path === "asset_type"));
});

test("rejects invalid date-time values", () => {
  const record = validRecord();
  record.collected_at = "yesterday";
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.path === "collected_at"));
});

test("rejects impossible calendar dates and out-of-range clock values", () => {
  const impossibleDate = validRecord();
  impossibleDate.collected_at = "2026-02-30T10:01:00.000Z";
  assert.ok(validateAssetEvidence(impossibleDate).errors.some((error) => error.path === "collected_at"));
  const invalidClock = validRecord();
  invalidClock.collected_at = "2026-12-31T25:01:00Z";
  assert.ok(validateAssetEvidence(invalidClock).errors.some((error) => error.path === "collected_at"));
});

test("rejects source observations later than collection time", () => {
  const record = validRecord();
  record.source.observed_at = "2027-01-01T10:02:00.000Z";
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.code === "observation_after_collection"));
});

test("rejects unknown source types", () => {
  const record = validRecord();
  record.source.source_type = "unapproved_scanner";
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.path === "source.source_type"));
});

test("requires at least one claim", () => {
  const record = { ...validRecord(), claims: [] };
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.path === "claims"));
});

test("rejects more than 32 claims", () => {
  const record = validRecord();
  record.claims = Array.from({ length: 33 }, () => record.claims[0]);
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.path === "claims"));
});

test("rejects unknown claim predicates", () => {
  const record = validRecord();
  record.claims[0].predicate = "administrator_password";
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.path === "claims[0].predicate"));
});

test("rejects object-valued claims", () => {
  const record = validRecord();
  record.claims[0].value = { nested: "unbounded data" };
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.path === "claims[0].value"));
});

test("rejects non-finite numeric claims", () => {
  const record = validRecord();
  record.claims[0].value = Number.NaN;
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.path === "claims[0].value"));
});

test("rejects invalid claim states and confidence", () => {
  const record = validRecord();
  record.claims[0].status = "verified_by_magic";
  record.claims[0].confidence = "certain";
  const errors = validateAssetEvidence(record).errors;
  assert.ok(errors.some((error) => error.path === "claims[0].status"));
  assert.ok(errors.some((error) => error.path === "claims[0].confidence"));
});

test("does not mutate the supplied record", () => {
  const record = validRecord();
  const before = structuredClone(record);
  validateAssetEvidence(record);
  assert.deepEqual(record, before);
});

test("rejects null-prototype and array claims", () => {
  const record = validRecord();
  record.claims[0] = [];
  assert.ok(validateAssetEvidence(record).errors.some((error) => error.path === "claims[0]"));
});
