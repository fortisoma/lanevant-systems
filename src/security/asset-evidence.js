const TOP_LEVEL_KEYS = new Set([
  "schema_version", "evidence_id", "tenant_id", "asset_ref", "asset_type",
  "source", "collected_at", "confidence", "claims"
]);
const SOURCE_KEYS = new Set(["source_type", "source_ref", "observed_at"]);
const CLAIM_KEYS = new Set(["predicate", "value", "status", "confidence", "evidence_ref"]);
const ASSET_TYPES = new Set([
  "endpoint", "server", "network_device", "cloud_resource", "application",
  "domain", "ip_address", "container", "identity", "unknown"
]);
const SOURCE_TYPES = new Set([
  "customer_inventory", "approved_connector", "manual_assertion", "synthetic_fixture"
]);
const CONFIDENCE = new Set(["high", "medium", "low", "unknown"]);
const CLAIM_STATUSES = new Set(["observed", "inferred", "customer_asserted", "disputed", "stale"]);
const PREDICATES = new Set([
  "hostname", "fqdn", "ip_address", "cloud_provider", "cloud_resource_id",
  "environment", "owner_ref", "business_criticality", "operating_system", "exposure_state"
]);

function isPlainObject(value) {
  if (value === null || typeof value !== "object" || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function hasOnlyKeys(value, allowed) {
  return Object.keys(value).every((key) => allowed.has(key));
}

function isDateTime(value) {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|([+-])(\d{2}):(\d{2}))$/.exec(value);
  if (!match) return false;
  const [, yearText, monthText, dayText, hourText, minuteText, secondText, zone, , offsetHourText, offsetMinuteText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const hour = Number(hourText);
  const minute = Number(minuteText);
  const second = Number(secondText);
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth) return false;
  if (hour > 23 || minute > 59 || second > 59) return false;
  if (zone !== "Z" && (Number(offsetHourText) > 23 || Number(offsetMinuteText) > 59)) return false;
  return Number.isFinite(Date.parse(value));
}

function isSafeIdentifier(value, min, max) {
  return typeof value === "string" &&
    value.length >= min && value.length <= max &&
    /^[a-zA-Z0-9][a-zA-Z0-9._:/-]*$/.test(value);
}

function validateAssetEvidence(record) {
  const errors = [];
  const issue = (path, code) => errors.push({ path, code });

  if (!isPlainObject(record)) {
    return { valid: false, errors: [{ path: "$", code: "object_required" }] };
  }
  if (!hasOnlyKeys(record, TOP_LEVEL_KEYS)) issue("$", "unknown_property");
  for (const key of ["schema_version", "evidence_id", "tenant_id", "asset_ref", "asset_type", "source", "collected_at", "confidence", "claims"]) {
    if (!Object.hasOwn(record, key)) issue(key, "required");
  }

  if (record.schema_version !== "1.0.0") issue("schema_version", "unsupported_version");
  if (typeof record.evidence_id !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(record.evidence_id)) issue("evidence_id", "uuid_required");
  if (!isSafeIdentifier(record.tenant_id, 3, 128)) issue("tenant_id", "invalid_tenant_identifier");
  if (!isSafeIdentifier(record.asset_ref, 3, 256)) issue("asset_ref", "invalid_asset_reference");
  if (!ASSET_TYPES.has(record.asset_type)) issue("asset_type", "unsupported_asset_type");
  if (!CONFIDENCE.has(record.confidence)) issue("confidence", "invalid_confidence");
  if (!isDateTime(record.collected_at)) issue("collected_at", "invalid_datetime");

  if (!isPlainObject(record.source)) {
    issue("source", "object_required");
  } else {
    if (!hasOnlyKeys(record.source, SOURCE_KEYS)) issue("source", "unknown_property");
    if (!SOURCE_TYPES.has(record.source.source_type)) issue("source.source_type", "unsupported_source_type");
    if (typeof record.source.source_ref !== "string" || record.source.source_ref.length < 1 || record.source.source_ref.length > 256) issue("source.source_ref", "invalid_source_reference");
    if (!isDateTime(record.source.observed_at)) issue("source.observed_at", "invalid_datetime");
    if (isDateTime(record.collected_at) && isDateTime(record.source.observed_at) && Date.parse(record.source.observed_at) > Date.parse(record.collected_at)) {
      issue("source.observed_at", "observation_after_collection");
    }
  }

  if (!Array.isArray(record.claims) || record.claims.length < 1 || record.claims.length > 32) {
    issue("claims", "claim_count_out_of_range");
  } else {
    record.claims.forEach((claim, index) => {
      const path = `claims[${index}]`;
      if (!isPlainObject(claim)) {
        issue(path, "object_required");
        return;
      }
      if (!hasOnlyKeys(claim, CLAIM_KEYS)) issue(path, "unknown_property");
      if (!PREDICATES.has(claim.predicate)) issue(`${path}.predicate`, "unsupported_predicate");
      const valueType = typeof claim.value;
      if (!["string", "number", "boolean"].includes(valueType) || (valueType === "number" && !Number.isFinite(claim.value)) || (valueType === "string" && claim.value.length > 512)) {
        issue(`${path}.value`, "invalid_claim_value");
      }
      if (!CLAIM_STATUSES.has(claim.status)) issue(`${path}.status`, "invalid_claim_status");
      if (!CONFIDENCE.has(claim.confidence)) issue(`${path}.confidence`, "invalid_confidence");
      if (claim.evidence_ref !== undefined && (typeof claim.evidence_ref !== "string" || claim.evidence_ref.length > 512)) {
        issue(`${path}.evidence_ref`, "invalid_evidence_reference");
      }
    });
  }

  return { valid: errors.length === 0, errors };
}

export { validateAssetEvidence };
