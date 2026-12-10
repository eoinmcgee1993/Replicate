# Initial Data Model

PostgreSQL, UUID primary keys, UTC timestamps, explicit workspace ownership. Apply row-level security or equivalent tenant predicates to every tenant-owned table.

## Core entities

- workspaces: tenant, plan, timezone, locale, status.
- users: identity provider subject, profile, status.
- workspace_members: workspace, user, role.
- business_profiles: name, industry (optional), website, hours, locale, escalation settings.
- agent_profiles: workspace, role, display name, config JSON, status, current version.
- agent_versions: immutable config snapshots, author and approval metadata.
- knowledge_sources: workspace, source type, source URI, ingestion status, retention policy.
- knowledge_chunks: source, content, embedding reference, access scope.
- phone_numbers: workspace, provider, provider number ID, E.164 number, routing config, status.
- contacts: workspace, normalized contact details, source, provenance, preferences, suppression state.
- contact_permissions: contact, channel, purpose, jurisdiction, evidence type, evidence reference, captured at, expires at, withdrawn at.
- suppression_entries: workspace, normalized destination, channel, reason, created at, source.
- calls: workspace, agent version, direction, provider IDs, timestamps, status, outcome, cost, retention metadata.
- call_artifacts: call, transcript/recording/summary type, storage reference, consent/policy basis, expiry.
- appointments: workspace, contact, calendar provider, external ID, start/end, status.
- campaigns: workspace, purpose, audience definition, schedule, approval state, policy version.
- campaign_recipients: campaign, contact, eligibility decision, decision timestamp, attempt count, status.
- audit_events: workspace, actor, action, target, decision, metadata, timestamp.
- usage_ledger: workspace, provider, meter, quantity, unit, cost, currency, source event.

## Security and integrity

- Unique constraints on provider event IDs and normalized suppression keys.
- Foreign keys include workspace ID where practical.
- Never store raw payment card data.
- Keep secrets in a secrets manager, never in these tables.
- Record permission evidence and withdrawals as append-only events where feasible.
- Do not store call recordings by default; require an explicit retention configuration and lawful basis.
- Apply retention and deletion jobs to transcripts, recordings and contact data.
