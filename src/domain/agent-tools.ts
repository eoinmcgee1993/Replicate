import type { AgentProfile } from "./agent-profile";

export type AgentToolName =
  | "answer_faq"
  | "capture_lead"
  | "book_appointment"
  | "transfer_call"
  | "create_task";

export interface AgentToolRequest {
  workspaceId: string;
  agentProfileId: string;
  callId: string;
  tool: AgentToolName;
  input: Record<string, unknown>;
}

export interface AgentToolResult {
  ok: boolean;
  output?: Record<string, unknown>;
  errorCode?: "NOT_PERMITTED" | "INVALID_INPUT" | "UNAVAILABLE" | "FAILED";
}

export function isToolPermitted(profile: AgentProfile, tool: AgentToolName): boolean {
  return profile.permittedActions.includes(tool);
}

export function assertToolPermitted(profile: AgentProfile, tool: AgentToolName): void {
  if (!isToolPermitted(profile, tool)) {
    throw new Error(`Agent ${profile.id} is not permitted to execute tool: ${tool}`);
  }
}
