const CRITICALITY = new Set(["critical", "high", "medium", "low", "unknown"]);
const REACHABILITY = new Set(["internet_reachable", "externally_reachable", "internal_only", "isolated", "unknown"]);
const EVIDENCE_ASSESSMENT = new Set(["independently_verified", "corroborated", "single_source", "unverified", "unknown"]);
const KEYS = new Set(["schema_version", "tenant_id", "asset_ref", "asset_criticality", "reachability", "evidence_assessment", "assessor_ref", "assessment_ref", "assessed_at"]);
const IDENTIFIER = /^[a-zA-Z0-9][a-zA-Z0-9._:/-]*$/;

function validAssessmentDate(value) {
  if (typeof value !== "string") return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(?:\.\d+)?(Z|([+-])(\d{2}):(\d{2}))$/.exec(value);
  if (!match) return false;
  const [, y, m, d, h, min, sec, zone, , oh, om] = match;
  const month = Number(m), day = Number(d);
  if (month < 1 || month > 12 || day < 1 || day > new Date(Date.UTC(Number(y), month, 0)).getUTCDate()) return false;
  if (Number(h) > 23 || Number(min) > 59 || Number(sec) > 59) return false;
  if (zone !== "Z" && (Number(oh) > 23 || Number(om) > 59)) return false;
  return Number.isFinite(Date.parse(value));
}

function validateExposurePriorityContext(context) {
  const errors = [];
  const issue = (path, code) => errors.push({ path, code });
  if (context === null || typeof context !== "object" || Array.isArray(context) ||
      ![Object.prototype, null].includes(Object.getPrototypeOf(context))) {
    return { valid: false, errors: [{ path: "$", code: "object_required" }] };
  }
  if (Object.keys(context).some((key) => !KEYS.has(key))) issue("$", "unknown_property");
  for (const key of KEYS) if (!Object.hasOwn(context, key)) issue(key, "required");
  if (context.schema_version !== "1.0.0") issue("schema_version", "unsupported_version");
  if (typeof context.tenant_id !== "string" || context.tenant_id.length < 3 || context.tenant_id.length > 128 || !IDENTIFIER.test(context.tenant_id)) issue("tenant_id", "invalid_tenant_identifier");
  if (typeof context.asset_ref !== "string" || context.asset_ref.length < 3 || context.asset_ref.length > 256 || !IDENTIFIER.test(context.asset_ref)) issue("asset_ref", "invalid_asset_reference");
  if (!CRITICALITY.has(context.asset_criticality)) issue("asset_criticality", "invalid_asset_criticality");
  if (!REACHABILITY.has(context.reachability)) issue("reachability", "invalid_reachability");
  if (!EVIDENCE_ASSESSMENT.has(context.evidence_assessment)) issue("evidence_assessment", "invalid_evidence_assessment");
  for (const key of ["assessor_ref", "assessment_ref"]) {
    if (typeof context[key] !== "string" || context[key].trim().length < 1 || context[key].length > 256) issue(key, "invalid_reference");
  }
  if (!validAssessmentDate(context.assessed_at)) issue("assessed_at", "invalid_datetime");
  return { valid: errors.length === 0, errors };
}

export { validateExposurePriorityContext };
