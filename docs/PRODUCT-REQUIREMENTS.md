# Product Requirements: Master Agent OS

## Product promise

A non-technical business owner can configure, test and operate a reliable AI communications team from one workspace. The platform should make the first useful inbound agent easy to launch, then grow into a complete call-centre operation without forcing a migration.

## Customers

- Solo operators and independent professionals.
- Local service businesses and appointment-led businesses.
- Small agencies and sales teams.
- Growing companies with support or reception workloads.
- Enterprise teams requiring governance, integrations and dedicated controls.

## MVP user journeys

### A. Create an inbound receptionist
1. Create workspace and business profile.
2. Choose a general-purpose receptionist template.
3. Add business hours, FAQs and service information.
4. Configure allowed actions: answer FAQs, capture enquiry, book, transfer.
5. Choose escalation destination and fallback behaviour.
6. Run scripted and free-form simulations.
7. Connect a number through a supported provider.
8. Activate only after a successful test and explicit owner approval.

### B. Handle a call
1. Receive provider webhook and verify signature.
2. Resolve tenant, phone number and active agent profile.
3. Load only the knowledge and tools permitted for that agent.
4. Disclose AI identity and recording status as configured by policy.
5. Handle request, collect minimum required information and execute permitted tools.
6. Transfer or end safely.
7. Persist call metadata, transcript only where permitted, summary, outcome and usage.
8. Queue quality checks and follow-up tasks.

### C. Run an outbound callback
1. Create or import a contact with source and lawful-contact evidence.
2. Select a callback request or other approved purpose.
3. Evaluate jurisdiction, channel, contact type, consent/lawful basis, suppression, time window, frequency and caller identity.
4. Block by default if evidence is missing or ambiguous.
5. Preview script, disclosure and call purpose.
6. Require owner approval before campaign activation.
7. Re-check eligibility immediately before each dial.
8. Stop on opt-out, complaint, wrong party or policy failure.
9. Record the decision and outcome for audit.

## MVP features

### Workspace and identity
- Multi-tenant workspace model.
- Owner and operator roles.
- Business profile, timezone, working hours and escalation contacts.

### Agent builder
- Six reusable roles: receptionist, sales assistant, appointment setter, support, lead qualifier and executive assistant.
- Role is a configuration over one shared runtime.
- Tone, language, knowledge sources, allowed actions and escalation rules.
- Versioned agent configuration and rollback.

### Calls
- Inbound call lifecycle.
- Provider-neutral voice adapter.
- Test-call/simulation mode.
- Call transcript and summary with retention controls.
- Human transfer and fallback.
- Call outcomes and error states.

### CRM
- Contacts, companies, interaction history and notes.
- Source/provenance for contact records.
- Suppression status and contact preferences.
- Appointments and tasks.

### Outbound
- Requested callbacks and existing-customer follow-up only in initial release.
- Eligibility gate before queueing and again immediately before dial.
- Suppression and opt-out processing.
- Configurable contact frequency and local calling windows.
- No purchased-list or scraped-number autodialling in MVP.

### Reporting
- Calls attempted, connected, completed and transferred.
- Qualified enquiries and appointments.
- Appointment attendance where integrated.
- Cost per call and cost per outcome.
- Quality and compliance exceptions.

## Non-functional requirements

- Tenant isolation enforced in data access, not only UI.
- Webhook signature verification and idempotency.
- Secrets stored outside source control.
- Encryption in transit and at rest through managed infrastructure.
- Audit log for sensitive actions and policy decisions.
- Configurable retention and deletion.
- Accessible, mobile-first operator UI.
- Graceful provider outage and human fallback.
- Observable latency, error rates and spend.
- No automatic production activation after configuration changes.

## Explicit non-goals for MVP

- Building an LLM, speech recognition model, TTS model or carrier network.
- Autonomous negotiation or high-impact decisions.
- Unrestricted cold-call dialling.
- Visual no-code workflow canvas.
- Native mobile applications.
- Custom enterprise data residency before demand is validated.
