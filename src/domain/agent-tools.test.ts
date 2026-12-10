import test from "node:test";
import assert from "node:assert/strict";
import { assertToolPermitted, isToolPermitted } from "./agent-tools";
import type { AgentProfile } from "./agent-profile";

const profile: AgentProfile = {
  id: "agent_1",
  workspaceId: "workspace_1",
  name: "Receptionist",
  role: "receptionist",
  language: "en",
  voiceProvider: null,
  voiceId: null,
  knowledgeBaseIds: [],
  permittedActions: ["answer_faq", "capture_lead", "transfer_call"],
  escalationRules: ["caller_requests_human"],
  compliancePolicyId: "policy_1",
  version: 1,
  status: "testing",
};

test("allows only configured agent tools", () => {
  assert.equal(isToolPermitted(profile, "answer_faq"), true);
  assert.equal(isToolPermitted(profile, "book_appointment"), false);
});

test("throws when an agent attempts an unconfigured action", () => {
  assert.throws(() => assertToolPermitted(profile, "book_appointment"));
});
