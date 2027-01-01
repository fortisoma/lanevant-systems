import { validateExposureFinding } from "./exposure-finding.js";
import { validateExposurePriorityContext } from "./exposure-priority-context.js";

const SEVERITY_POINTS = Object.freeze({ critical: 40, high: 30, medium: 20, low: 10, informational: 0 });
const CRITICALITY_POINTS = Object.freeze({ critical: 20, high: 15, medium: 10, low: 5 });
const REACHABILITY_POINTS = Object.freeze({ internet_reachable: 20, externally_reachable: 15, internal_only: 5, isolated: 0 });
const EVIDENCE_POINTS = Object.freeze({ independently_verified: 10, corroborated: 7, single_source: 4, unverified: 0 });

function prioritiseExposureFinding(finding, context) {
  const findingValidation = validateExposureFinding(finding);
  const contextValidation = validateExposurePriorityContext(context);
  if (!findingValidation.valid || !contextValidation.valid) {
    return {
      status: "invalid_input",
      score: null,
      priority: "unscored",
      errors: {
        finding: findingValidation.errors,
        context: contextValidation.errors
      }
    };
  }

  if (finding.tenant_id !== context.tenant_id || finding.asset_ref !== context.asset_ref) {
    return {
      status: "scope_mismatch",
      score: null,
      priority: "unscored",
      errors: { scope: [{ code: "finding_context_scope_mismatch" }] }
    };
  }

  const missing = [];
  if (finding.severity === "unknown") missing.push("severity");
  if (context.asset_criticality === "unknown") missing.push("asset_criticality");
  if (context.reachability === "unknown") missing.push("reachability");
  if (context.evidence_assessment === "unknown") missing.push("evidence_assessment");

  if (missing.length) {
    return {
      status: "incomplete_context",
      score: null,
      priority: "unscored",
      missing_dimensions: missing,
      uncertainty: {
        finding_confidence: finding.confidence,
        evidence_assessment: context.evidence_assessment
      },
      assessment_ref: context.assessment_ref,
      assessor_ref: context.assessor_ref,
      assessed_at: context.assessed_at
    };
  }

  const factors = {
    severity: { value: finding.severity, points: SEVERITY_POINTS[finding.severity], maximum: 40 },
    asset_criticality: { value: context.asset_criticality, points: CRITICALITY_POINTS[context.asset_criticality], maximum: 20 },
    reachability: { value: context.reachability, points: REACHABILITY_POINTS[context.reachability], maximum: 20 },
    evidence_assessment: { value: context.evidence_assessment, points: EVIDENCE_POINTS[context.evidence_assessment], maximum: 10 }
  };
  const score = Object.values(factors).reduce((total, factor) => total + factor.points, 0);
  const priority = score >= 72 ? "critical" : score >= 54 ? "high" : score >= 36 ? "moderate" : "low";
  return {
    status: "scored",
    score,
    maximum_score: 90,
    priority,
    factors,
    uncertainty: {
      finding_confidence: finding.confidence,
      low_or_unknown_confidence: finding.confidence === "low" || finding.confidence === "unknown",
      evidence_assessment: context.evidence_assessment,
      reviewer_attested: true
    },
    limitations: [
      "This is a transparent prioritisation index, not a probability of compromise or a calibrated risk measurement.",
      "Evidence assessment is an attributed reviewer judgement, not cryptographic proof or independent verification by this function.",
      "Finding confidence is reported separately and does not increase the score."
    ],
    finding_id: finding.finding_id,
    tenant_id: finding.tenant_id,
    asset_ref: finding.asset_ref,
    assessment_ref: context.assessment_ref,
    assessor_ref: context.assessor_ref,
    assessed_at: context.assessed_at
  };
}

export { prioritiseExposureFinding };
