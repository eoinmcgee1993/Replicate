# Technical Architecture

## Principles

1. One conversation runtime, many versioned agent profiles.
2. Provider independence at voice, telephony, model and calendar boundaries.
3. Tenant isolation and least privilege by default.
4. Compliance checks are executable policy, not prompt instructions.
5. Human escalation is a first-class workflow.
6. Build the smallest useful inbound product before expanding outbound.

## Logical components

- Web application: onboarding, agent builder, contacts, call history, campaigns and analytics.
- API: authentication, tenant resolution, business operations and provider webhooks.
- Agent runtime: conversation state, tool permissions, knowledge retrieval and turn orchestration.
- Voice adapter: normalized events and commands across voice vendors.
- Telephony adapter: numbers, inbound routing, outbound dial requests and transfers.
- Policy service: jurisdiction, contact eligibility, consent evidence, suppression, quiet hours and frequency.
- CRM service: contacts, companies, activities, appointments and tasks.
- Job processor: post-call work, callbacks, reminders and analytics.
- Audit service: immutable policy and operator events.
- PostgreSQL: tenant-scoped operational data.

## Call lifecycle

```text
Provider webhook
  -> verify signature
  -> idempotency check
  -> resolve called number and workspace
  -> load active agent version and policy
  -> create call session
  -> disclose AI / recording status
  -> converse using allow-listed tools
  -> transfer, complete or fail safely
  -> persist permitted artifacts
  -> enqueue summary, QA and follow-up
```

## Outbound lifecycle

```text
Contact + purpose + evidence
  -> policy evaluation
  -> eligible / blocked / needs review
  -> owner approval
  -> scheduled queue
  -> policy re-evaluation immediately before dial
  -> provider dial request
  -> live opt-out and stop detection
  -> outcome + evidence + audit
```

No UI control or LLM output can bypass the policy service.

## Adapter contracts

Implement interfaces before choosing a provider:
- VoiceProvider: provision/configure agent, receive events, initiate permitted call, transfer, retrieve usage.
- TelephonyProvider: provision number, route inbound, place call, transfer and release.
- LanguageModelProvider: structured response, tool call and streaming.
- CalendarProvider: availability, create, reschedule and cancel appointment.
- KnowledgeProvider: ingest, search and cite source chunks.

Each adapter must expose capabilities and regional constraints. Provider-specific IDs remain inside adapter mappings.

## Runtime reliability

- Webhook verification, replay protection and idempotency keys.
- Durable queue for post-call tasks and outbound scheduling.
- Retry only idempotent operations.
- Dead-letter queue and operator-visible failures.
- Circuit breakers for external providers.
- Spend limits per workspace and global kill switch.
- Human fallback when provider or agent is unavailable.

## Latency targets

Initial engineering targets, to be validated under realistic conditions:
- Median end-of-user-turn to first agent audio: <= 1.2 seconds.
- p95: <= 2.0 seconds for supported languages and providers.
- Tool execution time tracked separately.
- Fail safe rather than fabricate when a tool times out.

These are product targets, not vendor guarantees.
