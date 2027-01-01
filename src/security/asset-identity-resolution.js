import { validateAssetEvidence } from "./asset-evidence.js";

const STRONG_PREDICATES = new Set(["cloud_provider", "cloud_resource_id"]);
const WEAK_PREDICATES = new Set(["hostname", "fqdn", "ip_address"]);
const MATCHABLE_STATUSES = new Set(["observed"]);
const MATCHABLE_CONFIDENCE = new Set(["high", "medium"]);

function normalise(value) {
  return String(value).trim().toLowerCase();
}

function strongIdentity(record) {
  const values = new Map();
  for (const claim of record.claims) {
    if (!STRONG_PREDICATES.has(claim.predicate) ||
        !MATCHABLE_STATUSES.has(claim.status) ||
        !MATCHABLE_CONFIDENCE.has(claim.confidence) ||
        typeof claim.value !== "string" || claim.value.trim() === "") continue;
    const set = values.get(claim.predicate) ?? new Set();
    set.add(normalise(claim.value));
    values.set(claim.predicate, set);
  }
  const providers = [...(values.get("cloud_provider") ?? [])].sort();
  const resourceIds = [...(values.get("cloud_resource_id") ?? [])].sort();
  if (providers.length > 1 || resourceIds.length > 1) {
    return { conflict: "multiple_strong_identity_values" };
  }
  if (providers.length === 1 && resourceIds.length === 1) {
    return { key: JSON.stringify([record.tenant_id, record.asset_type, providers[0], resourceIds[0]]) };
  }
  return { key: null };
}

function weakSignals(record) {
  return record.claims
    .filter((claim) => WEAK_PREDICATES.has(claim.predicate) &&
      MATCHABLE_STATUSES.has(claim.status) &&
      MATCHABLE_CONFIDENCE.has(claim.confidence) &&
      typeof claim.value === "string" && claim.value.trim() !== "")
    .map((claim) => ({ predicate: claim.predicate, value: normalise(claim.value) }))
    .sort((a, b) => a.predicate.localeCompare(b.predicate) || a.value.localeCompare(b.value));
}

/**
 * Resolve only exact, observed cloud identities. This function never merges or
 * mutates source records; its output is a reviewable set of proposed links.
 */
function resolveAssetIdentities(records) {
  if (!Array.isArray(records)) {
    return { groups: [], conflicts: [], unresolved: [], invalid_records: [{ index: null, code: "array_required" }] };
  }

  const invalid_records = [];
  const accepted = [];
  records.forEach((record, index) => {
    const validation = validateAssetEvidence(record);
    if (!validation.valid) {
      invalid_records.push({ index, code: "invalid_asset_evidence", errors: validation.errors });
      return;
    }
    accepted.push({ record, index, identity: strongIdentity(record) });
  });

  const assetIdentityKeys = new Map();
  for (const item of accepted) {
    const refKey = JSON.stringify([item.record.tenant_id, item.record.asset_type, item.record.asset_ref]);
    if (!item.identity.key) continue;
    const keys = assetIdentityKeys.get(refKey) ?? new Set();
    keys.add(item.identity.key);
    assetIdentityKeys.set(refKey, keys);
  }

  const conflictedRefs = new Set();
  const conflicts = [];
  for (const [refKey, keys] of assetIdentityKeys) {
    if (keys.size > 1) {
      conflictedRefs.add(refKey);
      conflicts.push({ asset_ref_key: refKey, reason: "asset_reference_has_conflicting_strong_identities" });
    }
  }

  const grouped = new Map();
  const unresolved = [];
  for (const item of accepted) {
    const { record, index, identity } = item;
    const refKey = JSON.stringify([record.tenant_id, record.asset_type, record.asset_ref]);
    if (identity.conflict) {
      conflicts.push({ record_index: index, asset_ref: record.asset_ref, reason: identity.conflict });
      continue;
    }
    if (conflictedRefs.has(refKey)) continue;
    if (!identity.key) {
      unresolved.push({
        record_index: index,
        evidence_id: record.evidence_id,
        asset_ref: record.asset_ref,
        reason: "strong_identity_insufficient",
        weak_signals: weakSignals(record)
      });
      continue;
    }
    const members = grouped.get(identity.key) ?? [];
    members.push({ record_index: index, evidence_id: record.evidence_id, asset_ref: record.asset_ref });
    grouped.set(identity.key, members);
  }

  const groups = [...grouped.entries()]
    .filter(([, members]) => members.length > 1)
    .map(([identity_key, members]) => ({
      identity_key,
      tenant_id: JSON.parse(identity_key)[0],
      asset_type: JSON.parse(identity_key)[1],
      members: members.sort((a, b) => a.evidence_id.localeCompare(b.evidence_id))
    }))
    .sort((a, b) => a.identity_key.localeCompare(b.identity_key));

  for (const [identity_key, members] of grouped) {
    if (members.length === 1) {
      const member = members[0];
      unresolved.push({
        record_index: member.record_index,
        evidence_id: member.evidence_id,
        asset_ref: member.asset_ref,
        reason: "strong_identity_has_no_matching_peer",
        weak_signals: []
      });
    }
  }

  conflicts.sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
  unresolved.sort((a, b) => a.evidence_id.localeCompare(b.evidence_id));
  invalid_records.sort((a, b) => a.index - b.index);
  return { groups, conflicts, unresolved, invalid_records };
}

export { resolveAssetIdentities };
