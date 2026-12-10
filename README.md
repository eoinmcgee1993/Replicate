# Master Agent OS

An independent, modular AI communications and call-centre platform for solopreneurs, small businesses, growing teams and enterprise operators.

**Build status:** foundation branch. The local workspace prototype is available at `/console`. No production deployment, paid provider connection, live telephony, or customer data is configured.

## Product direction

One workspace for inbound reception, approved outbound follow-up, appointment setting, customer support, lead qualification and human handoff. All agents share one conversational runtime and a common operational layer.

## Architecture

- Web: Next.js App Router, React and TypeScript.
- Domain: provider-neutral TypeScript contracts and policy services.
- Data: PostgreSQL (Neon-compatible), tenant-scoped schema.
- Voice: adapter boundary for Retell/Vapi/SIP providers. No provider is hard-wired.
- Telephony: adapter boundary for carrier/SIP integrations.
- Jobs: asynchronous campaign and post-call processing.
- Safety: outbound eligibility gate, consent evidence, suppression, disclosure, call windows, frequency limits and audit events.
- Operations: calls, contacts, appointments, agent profiles, quality review and usage ledger.

## MVP sequence

1. Inbound receptionist, knowledge base, call log, summary and human escalation.
2. Appointment scheduling and missed-call recovery.
3. Permission-based outbound callbacks and follow-up.
4. Lightweight CRM and campaign operations.
5. Multi-agent teams, reporting, integrations and enterprise controls.

## Local development

Requirements: Node.js 22+, npm.

```bash
npm install
npm run dev
```

Run checks:

```bash
npm run typecheck
npm test
npm run lint
npm run build
```

The UI foundation is intentionally provider-free. Configure integrations only after reviewing pricing, data-processing terms, regional coverage and legal suitability.

## Safety boundaries

- No bulk autodialling or unsolicited AI marketing by default.
- A phone number being public is not evidence of permission to call.
- Outbound execution must pass jurisdiction-specific policy checks.
- Respect opt-outs immediately and persist suppression.
- AI identity disclosure, recording notices and lawful recording configuration are required where applicable.
- Human handoff must remain available for sensitive, ambiguous or high-impact situations.

See `docs/` for requirements, architecture, data model, workspace isolation, commercial model, provider evaluation, compliance design and delivery plan.
