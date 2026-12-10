export type AgentRole =
  | "receptionist"
  | "sales_assistant"
  | "appointment_setter"
  | "customer_support"
  | "lead_qualifier"
  | "executive_assistant";

export interface AgentProfile {
  id: string;
  workspaceId: string;
  name: string;
  role: AgentRole;
  language: string;
  voiceProvider: string | null;
  voiceId: string | null;
  knowledgeBaseIds: string[];
  permittedActions: Array<"answer_faq" | "capture_lead" | "book_appointment" | "transfer_call" | "create_task">;
  escalationRules: string[];
  compliancePolicyId: string;
  version: number;
  status: "draft" | "testing" | "active" | "paused" | "archived";
}
