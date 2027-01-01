import test from "node:test";
import assert from "node:assert/strict";
import { resolveAssetIdentities } from "../../src/security/asset-identity-resolution.js";

const record = (overrides = {}) => ({
  schema_version: "1.0.0",
  evidence_id: "7d8f3f5b-0f57-4d91-9f16-62ec4a7e8e12",
  tenant_id: "tenant-demo-01",
  asset_ref: "asset:inventory:server-001",
  asset_type: "cloud_resource",
  source: { source_type: "synthetic_fixture", source_ref: "fixture:001", observed_at: "2026-12-31T10:00:00.000Z" },
  collected_at: "2026-12-31T10:01:00.000Z",
  confidence: "high",
  claims: [
    { predicate: "cloud_provider", value: "AWS", status: "observed", confidence: "high" },
    { predicate: "cloud_resource_id", value: "i-0123456789abcdef0", status: "observed", confidence: "high" }
  ],
  ...overrides
});

const second = () => record({
  evidence_id: "8d8f3f5b-0f57-4d91-9f16-62ec4a7e8e13",
  asset_ref: "asset:connector:server-900"
});

test("links exact observed cloud identities within one tenant and asset type", () => {
  const result = resolveAssetIdentities([record(), second()]);
  assert.equal(result.groups.length, 1);
  assert.equal(result.groups[0].members.length, 2);
  assert.deepEqual(result.conflicts, []);
});

test("normalises provider and resource identifier case deterministically", () => {
  const other = second();
  other.claims[0].value = "aws";
  other.claims[1].value = "I-0123456789ABCDEF0";
  assert.equal(resolveAssetIdentities([record(), other]).groups.length, 1);
});

test("does not link identical resource identifiers across tenants", () => {
  const other = second();
  other.tenant_id = "tenant-demo-02";
  assert.equal(resolveAssetIdentities([record(), other]).groups.length, 0);
});

test("does not link identical identifiers across asset types", () => {
  const other = second();
  other.asset_type = "server";
  assert.equal(resolveAssetIdentities([record(), other]).groups.length, 0);
});

test("does not auto-link on hostname or IP address alone", () => {
  const weak = record({ claims: [
    { predicate: "hostname", value: "shared.example.test", status: "observed", confidence: "high" },
    { predicate: "ip_address", value: "192.0.2.10", status: "observed", confidence: "high" }
  ] });
  const result = resolveAssetIdentities([weak]);
  assert.equal(result.groups.length, 0);
  assert.equal(result.unresolved[0].reason, "strong_identity_insufficient");
  assert.equal(result.unresolved[0].weak_signals.length, 2);
});

test("ignores disputed and stale strong identity claims", () => {
  const disputed = record({ claims: [
    { predicate: "cloud_provider", value: "AWS", status: "disputed", confidence: "high" },
    { predicate: "cloud_resource_id", value: "i-0123456789abcdef0", status: "stale", confidence: "high" }
  ] });
  assert.equal(resolveAssetIdentities([disputed]).groups.length, 0);
});

test("surfaces contradictory strong identities for one asset reference", () => {
  const contradictory = second();
  contradictory.claims[1].value = "i-fffffffffffffffff";
  const result = resolveAssetIdentities([record(), contradictory]);
  assert.equal(result.groups.length, 0);
  assert.ok(result.conflicts.some((item) => item.reason === "asset_reference_has_conflicting_strong_identities"));
});

test("surfaces multiple strong identity values on one record", () => {
  const malformedIdentity = record();
  malformedIdentity.claims.push({ predicate: "cloud_resource_id", value: "i-fffffffffffffffff", status: "observed", confidence: "high" });
  const result = resolveAssetIdentities([malformedIdentity]);
  assert.equal(result.groups.length, 0);
  assert.ok(result.conflicts.some((item) => item.reason === "multiple_strong_identity_values"));
});

test("rejects invalid evidence records from resolution", () => {
  const invalid = record({ tenant_id: "../other" });
  const result = resolveAssetIdentities([invalid]);
  assert.equal(result.invalid_records.length, 1);
  assert.equal(result.groups.length, 0);
});

test("is deterministic regardless of input order", () => {
  const a = record();
  const b = second();
  assert.deepEqual(resolveAssetIdentities([a, b]), resolveAssetIdentities([b, a]));
});

test("does not mutate evidence records", () => {
  const a = record();
  const b = second();
  const before = structuredClone([a, b]);
  resolveAssetIdentities([a, b]);
  assert.deepEqual([a, b], before);
});

test("rejects non-array input without throwing", () => {
  assert.equal(resolveAssetIdentities(null).invalid_records[0].code, "array_required");
});

test("reports a strong identity with no matching peer as unresolved", () => {
  const result = resolveAssetIdentities([record()]);
  assert.equal(result.groups.length, 0);
  assert.equal(result.unresolved[0].reason, "strong_identity_has_no_matching_peer");
});
