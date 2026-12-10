export type CallStatus =
  | "queued"
  | "ringing"
  | "in_progress"
  | "transferring"
  | "completed"
  | "failed"
  | "cancelled";

const transitions: Record<CallStatus, CallStatus[]> = {
  queued: ["ringing", "cancelled", "failed"],
  ringing: ["in_progress", "cancelled", "failed"],
  in_progress: ["transferring", "completed", "failed"],
  transferring: ["completed", "failed"],
  completed: [],
  failed: [],
  cancelled: [],
};

export function canTransitionCall(from: CallStatus, to: CallStatus): boolean {
  return transitions[from].includes(to);
}

export function transitionCall(from: CallStatus, to: CallStatus): CallStatus {
  if (!canTransitionCall(from, to)) {
    throw new Error(`Invalid call transition: ${from} -> ${to}`);
  }
  return to;
}
