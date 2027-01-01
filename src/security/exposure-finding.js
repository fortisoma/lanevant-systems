const FINDING_TYPES = new Set(["vulnerability", "misconfiguration", "exposed_service", "weak_configuration", "unknown"]);
const STATES = new Set(["open", "resolved"]);
const SEVERITIES = new Set(["critical", "high", "medium", "low", "informational", "unknown"]);
const CONFIDENCE = new Set(["high", "medium", "low", "unknown"]);
const KEYS = new Set(["schema_version", "finding_id", "tenant_id", "asset_ref", "finding_type", "title", "source_ref", "detected_at", "state", "severity", "confidence", "evidence_refs"]);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const IDENTIFIER = /^[a-zA-Z0-9][a-zA-Z0-9._:/-]*$/;

function validDateTime(value) {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|([+-])(\d{2}):(\d{2}))$/.exec(value);
  if (!match) return false;
  const [, y, m, d, h, min, sec, zone, , oh, om] = match;
  const year = Number(y), month = Number(m), day = Number(d);
  if (month < 1 || month > 12 || day < 1 || day > new Date(Date.UTC(year, month, 0)).getUTCDate()) return false;
  if (Number(h) > 23 || Number(min) > 59 || Number(sec) > 59) return false;
  if (zone !== "Z" && (Number(oh) > 23 || Number(om) > 59)) return false;
  return Number.isFinite(Date.parse(value));
}

function validateExposureFinding(record) {
  const errors = [];
  const issue = (path, code) => errors.push({ path, code });
  if (record === null || typeof record !== "object" || Array.isArray(record) ||
      ![Object.prototype, null].includes(Object.getPrototypeOf(record))) {
    return { valid: false, errors: [{ path: "$", code: "object_required" }] };
  }
  if (Object.keys(record).some((key) => !KEYS.has(key))) issue("$", "unknown_property");
  for (const key of KEYS) if (!Object.hasOwn(record, key)) issue(key, "required");
  if (record.schema_version !== "1.0.0") issue("schema_version", "unsupported_version");
  if (typeof record.finding_id !== "string" || !UUID.test(record.finding_id)) issue("finding_id", "uuid_required");
  if (typeof record.tenant_id !== "string" || record.tenant_id.length < 3 || record.tenant_id.length > 128 || !IDENTIFIER.test(record.tenant_id)) issue("tenant_id", "invalid_tenant_identifier");
  if (typeof record.asset_ref !== "string" || record.asset_ref.length < 3 || record.asset_ref.length > 256 || !IDENTIFIER.test(record.asset_ref)) issue("asset_ref", "invalid_asset_reference");
  if (!FINDING_TYPES.has(record.finding_type)) issue("finding_type", "unsupported_finding_type");
  if (typeof record.title !== "string" || record.title.trim().length < 3 || record.title.length > 256) issue("title", "invalid_title");
  if (typeof record.source_ref !== "string" || record.source_ref.length < 1 || record.source_ref.length > 256) issue("source_ref", "invalid_source_reference");
  if (!validDateTime(record.detected_at)) issue("detected_at", "invalid_datetime");
  if (!STATES.has(record.state)) issue("state", "invalid_state");
  if (!SEVERITIES.has(record.severity)) issue("severity", "invalid_severity");
  if (!CONFIDENCE.has(record.confidence)) issue("confidence", "invalid_confidence");
  if (!Array.isArray(record.evidence_refs) || record.evidence_refs.length < 1 || record.evidence_refs.length > 32 ||
      record.evidence_refs.some((ref) => typeof ref !== "string" || ref.length < 1 || ref.length > 512) ||
      new Set(record.evidence_refs).size !== record.evidence_refs.length) issue("evidence_refs", "invalid_evidence_references");
  return { valid: errors.length === 0, errors };
}

export { validateExposureFinding };
