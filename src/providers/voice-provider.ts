export interface VoiceCallRequest {
  workspaceId: string;
  agentProfileId: string;
  destinationE164: string;
  sourceE164?: string;
  direction: "inbound" | "outbound";
  idempotencyKey: string;
  metadata?: Record<string, string>;
}

export type VoiceProviderEvent =
  | { type: "call.ringing"; providerCallId: string; occurredAt: string }
  | { type: "call.answered"; providerCallId: string; occurredAt: string }
  | { type: "call.transcript"; providerCallId: string; text: string; speaker: "agent" | "caller"; occurredAt: string }
  | { type: "call.transfer_started"; providerCallId: string; occurredAt: string }
  | { type: "call.completed"; providerCallId: string; durationSeconds: number; occurredAt: string }
  | { type: "call.failed"; providerCallId: string; code: string; occurredAt: string };

export interface VoiceProviderCapabilities {
  inbound: boolean;
  outbound: boolean;
  transfers: boolean;
  streamingEvents: boolean;
  recordingControls: boolean;
  supportedRegions: string[];
  supportedLanguages: string[];
}

export interface VoiceProvider {
  readonly id: string;
  getCapabilities(): Promise<VoiceProviderCapabilities>;
  verifyWebhook(rawBody: string, signature: string | null): Promise<boolean>;
  startCall(request: VoiceCallRequest): Promise<{ providerCallId: string }>;
  transferCall(providerCallId: string, destinationE164: string): Promise<void>;
  endCall(providerCallId: string): Promise<void>;
  normalizeWebhook(payload: unknown): VoiceProviderEvent[];
}
