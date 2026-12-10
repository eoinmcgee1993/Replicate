import test from "node:test";
import assert from "node:assert/strict";
import { canTransitionCall, transitionCall } from "./call-lifecycle";

test("allows a normal inbound call lifecycle", () => {
  assert.equal(transitionCall("queued", "ringing"), "ringing");
  assert.equal(transitionCall("ringing", "in_progress"), "in_progress");
  assert.equal(transitionCall("in_progress", "completed"), "completed");
});

test("allows human transfer during a live call", () => {
  assert.equal(canTransitionCall("in_progress", "transferring"), true);
});

test("prevents reopening a completed call", () => {
  assert.equal(canTransitionCall("completed", "in_progress"), false);
  assert.throws(() => transitionCall("completed", "in_progress"));
});
