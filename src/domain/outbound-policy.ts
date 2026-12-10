export type ContactPurpose = "requested_callback" | "service_follow_up" | "marketing";
export type PolicyDecision = "ALLOW" | "BLOCK" | "REVIEW";

export interface OutboundEligibilityInput {
  jurisdictionConfigured: boolean;
  legalPolicyApproved: boolean;
  recipientJurisdiction: string | null;
  purpose: ContactPurpose;
  evidencePresent: boolean;
  evidenceCurrent: boolean;
  evidenceCoversPurpose: boolean;
  suppressionMatch: boolean;
  optedOut: boolean;
  withinCallingWindow: boolean;
  frequencyCapPassed: boolean;
  callerIdentityVerified: boolean;
  aiDisclosureConfigured: boolean;
}

export interface OutboundEligibilityResult {
  decision: PolicyDecision;
  reasons: string[];
}

/**
 * Conservative product safety gate.
 * This is not a legal determination. A jurisdiction-specific, counsel-reviewed
 * policy must be configured before any real outbound execution is enabled.
 */
export function evaluateOutboundEligibility(
  input: OutboundEligibilityInput,
): OutboundEligibilityResult {
  const blocked: string[] = [];
  const review: string[] = [];

  if (input.suppressionMatch) blocked.push("destination_suppressed");
  if (input.optedOut) blocked.push("recipient_opted_out");
  if (!input.withinCallingWindow) blocked.push("outside_permitted_calling_window");
  if (!input.frequencyCapPassed) blocked.push("frequency_cap_exceeded");

  if (!input.jurisdictionConfigured) review.push("jurisdiction_not_configured");
  if (!input.legalPolicyApproved) review.push("jurisdiction_policy_not_approved");
  if (!input.recipientJurisdiction) review.push("recipient_jurisdiction_unknown");
  if (!input.evidencePresent) review.push("contact_permission_evidence_missing");
  if (!input.evidenceCurrent) review.push("contact_permission_evidence_not_current");
  if (!input.evidenceCoversPurpose) review.push("permission_does_not_cover_requested_purpose");
  if (!input.callerIdentityVerified) review.push("caller_identity_not_verified");
  if (!input.aiDisclosureConfigured) review.push("ai_disclosure_not_configured");

  if (blocked.length) return { decision: "BLOCK", reasons: blocked };
  if (review.length) return { decision: "REVIEW", reasons: review };

  // Marketing purpose must never inherit permission from a generic callback.
  if (input.purpose === "marketing" && !input.evidencePresent) {
    return { decision: "REVIEW", reasons: ["marketing_permission_requires_specific_review"] };
  }

  return { decision: "ALLOW", reasons: ["all_configured_controls_passed"] };
}
