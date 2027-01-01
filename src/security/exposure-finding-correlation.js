import { validateExposureFinding } from "./exposure-finding.js";

function correlationKey(record) {
  return JSON.stringify([
    record.tenant_id,
    record.asset_ref,
    record.finding_type,
    record.title.trim().toLowerCase().replace(/\\s+/g, " ")
  ]);
}

/**
 * Correlate explicit finding observations. Absence is never interpreted as
 * resolution; only a supplied state="resolved" observation closes a finding.
 */
function correlateExposureFindings(observations) {
  if (!Array.isArray(observations)) {
    return { findings: [], invalid_observations: [{ index: null, code: "array_required" }], conflicts: [] };
  }
  const invalid_observations = [];
  const conflicts = [];
  const valid = [];
  const ids = new Map();

  observations.forEach((record, index) => {
    const validation = validateExposureFinding(record);
    if (!validation.valid) {
      invalid_observations.push({ index, code: "invalid_exposure_finding", errors: validation.errors });
      return;
    }
    const prior = ids.get(record.finding_id);
    if (prior) {
      conflicts.push({ finding_id: record.finding_id, observation_indices: [prior.index, index], reason: "duplicate_finding_id" });
      prior.duplicate = true;
      return;
    }
    ids.set(record.finding_id, { index, duplicate: false });
    valid.push({ record, index });
  });

  const duplicateIds = new Set(conflicts.map((item) => item.finding_id));
  const groups = new Map();
  for (const item of valid) {
    if (duplicateIds.has(item.record.finding_id)) continue;
    const key = correlationKey(item.record);
    const group = groups.get(key) ?? [];
    group.push(item);
    groups.set(key, group);
  }

  const findings = [];
  for (const [key, items] of groups) {
    items.sort((a, b) => Date.parse(a.record.detected_at) - Date.parse(b.record.detected_at) ||
      a.record.finding_id.localeCompare(b.record.finding_id));
    let lifecycle = "unseen";
    let previous = null;
    const events = [];
    for (const item of items) {
      const record = item.record;
      let transition;
      if (record.state === "resolved") {
        transition = lifecycle === "unseen" ? "resolved_without_prior_open" : lifecycle === "resolved" ? "still_resolved" : "resolved";
        lifecycle = "resolved";
      } else if (lifecycle === "unseen") {
        transition = "new";
        lifecycle = "active";
      } else if (lifecycle === "resolved") {
        transition = "reopened";
        lifecycle = "active";
      } else if (previous && (record.severity !== previous.severity ||
          record.confidence !== previous.confidence ||
          JSON.stringify([...record.evidence_refs].sort()) !== JSON.stringify([...previous.evidence_refs].sort()))) {
        transition = "changed";
      } else {
        transition = "active";
      }
      events.push({
        observation_index: item.index,
        finding_id: record.finding_id,
        detected_at: record.detected_at,
        reported_state: record.state,
        transition,
        severity: record.severity,
        confidence: record.confidence,
        evidence_refs: [...record.evidence_refs].sort()
      });
      previous = record;
    }
    findings.push({
      correlation_key: key,
      tenant_id: items[0].record.tenant_id,
      asset_ref: items[0].record.asset_ref,
      finding_type: items[0].record.finding_type,
      title: items[0].record.title.trim().replace(/\\s+/g, " "),
      lifecycle_state: lifecycle,
      first_seen: events[0].detected_at,
      last_seen: events[events.length - 1].detected_at,
      events
    });
  }
  findings.sort((a, b) => a.correlation_key.localeCompare(b.correlation_key));
  conflicts.sort((a, b) => a.finding_id.localeCompare(b.finding_id));
  invalid_observations.sort((a, b) => a.index - b.index);
  return { findings, invalid_observations, conflicts };
}

export { correlateExposureFindings };
