import test from "node:test";
import assert from "node:assert/strict";
import { evaluateOutboundEligibility, type OutboundEligibilityInput } from "./outbound-policy";

const eligible: OutboundEligibilityInput = {
  jurisdictionConfigured: true,
  legalPolicyApproved: true,
  recipientJurisdiction: "IE",
  purpose: "requested_callback",
  evidencePresent: true,
  evidenceCurrent: true,
  evidenceCoversPurpose: true,
  suppressionMatch: false,
  optedOut: false,
  withinCallingWindow: true,
  frequencyCapPassed: true,
  callerIdentityVerified: true,
  aiDisclosureConfigured: true,
};

test("allows only when all configured controls pass", () => {
  assert.equal(evaluateOutboundEligibility(eligible).decision, "ALLOW");
});

test("blocks a suppressed destination", () => {
  const result = evaluateOutboundEligibility({ ...eligible, suppressionMatch: true });
  assert.equal(result.decision, "BLOCK");
  assert.ok(result.reasons.includes("destination_suppressed"));
});

test("blocks an explicit opt-out", () => {
  assert.equal(evaluateOutboundEligibility({ ...eligible, optedOut: true }).decision, "BLOCK");
});

test("sends missing permission evidence to review, never allow", () => {
  const result = evaluateOutboundEligibility({ ...eligible, evidencePresent: false });
  assert.equal(result.decision, "REVIEW");
});

test("requires an approved jurisdiction policy", () => {
  const result = evaluateOutboundEligibility({ ...eligible, legalPolicyApproved: false });
  assert.equal(result.decision, "REVIEW");
});

test("requires permission evidence to cover the requested purpose", () => {\n  const result = evaluateOutboundEligibility({ ...eligible, purpose: "marketing", evidenceCoversPurpose: false });\n  assert.equal(result.decision, "REVIEW");\n  assert.ok(result.reasons.includes("permission_does_not_cover_requested_purpose"));\n});\n\ntest("blocks attempts outside the permitted calling window", () => {\n  assert.equal(evaluateOutboundEligibility({ ...eligible, withinCallingWindow: false }).decision, "BLOCK");\n});\n\ntest("blocks attempts that exceed the frequency cap", () => {\n  assert.equal(evaluateOutboundEligibility({ ...eligible, frequencyCapPassed: false }).decision, "BLOCK");\n});\n