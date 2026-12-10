# Delivery Plan and Acceptance Gates

Time estimates are planning ranges, not commitments. Provider access, integration readiness and testing findings may change them.

## Stage 0: Foundation
- Confirm stack and repo layout.
- Establish lint, typecheck, tests and CI.
- Define tenant and role model.
- Add provider interfaces and environment validation.
- Add policy domain model and audit event model.

**Gate:** clean build, tests and documented secret handling.

## Stage 1: Inbound receptionist
- Workspace setup and business profile.
- Agent template and versioned configuration.
- Knowledge base ingestion and source display.
- Voice adapter sandbox integration.
- Inbound number mapping and verified webhook.
- Call session, transcript/summary retention controls.
- Human transfer and failure fallback.
- Test call and explicit activation approval.

**Gate:** pilot business answers real inbound calls reliably, books or captures an enquiry, and transfers correctly.

## Stage 2: Appointments and CRM
- Contacts and activity history.
- Calendar adapter and conflict-safe booking.
- Missed-call recovery task.
- Call outcome and quality dashboard.

**Gate:** end-to-end enquiry to appointment flow works with idempotent booking.

## Stage 3: Permission-based outbound
- Contact evidence model.
- Suppression and opt-out controls.
- Jurisdiction policy engine.
- Requested callback workflow.
- Owner approval and pre-dial re-check.
- Live stop detection and audit.

**Gate:** policy test suite passes and legal review approves the first enabled jurisdiction and use case.

## Stage 4: Multi-agent call centre
- Department routing and multiple numbers.
- Queue and overflow handling.
- Agent assignment and concurrency controls.
- Supervisor monitoring and QA.
- Team permissions and spend limits.

## Stage 5: Commercial scale
- Usage ledger and transparent cost calculator.
- Subscription billing.
- Reseller/white-label.
- APIs and webhooks.
- Enterprise security, export and retention controls.

## Release gates for every stage

- Unit, integration and end-to-end tests.
- Security and tenant-isolation review.
- Accessibility review.
- Load and latency test.
- Provider failure and fallback test.
- Spend cap and kill-switch test.
- Documentation and rollback plan.
- Explicit owner approval before production activation.
