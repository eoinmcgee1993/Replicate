# Database isolation and migration notes

## Workspace isolation

Migration `0002_workspace_rls.sql` enables PostgreSQL row-level security on every workspace-owned table. Policies require both a transaction-scoped workspace ID and a membership check against the authenticated application user.

For each request, the trusted server must:
1. Authenticate the user independently.
2. Resolve workspace membership from trusted identity data.
3. Begin a database transaction.
4. Set `app.user_id` and `app.workspace_id` using parameterized `set_config(..., true)` calls (the final `true` makes values transaction-local).
5. Perform all tenant reads and writes inside that transaction, then commit or roll back.

Never accept either setting from a browser request. Never expose the database credential to the browser. Use a separate migration role and a restricted runtime role. Because PostgreSQL custom settings are mutable by the active database session, this pattern is a trusted-server tenant-filter backstop, not a cryptographic identity boundary. It does not defend against a compromised application process or arbitrary SQL execution under the runtime role. For stronger isolation, evaluate database-verified signed identity claims or separate database roles before enterprise release. The function owner must be a controlled database role, not the runtime role. Review grants and function ownership for the chosen PostgreSQL host before production.

The migration intentionally does not define workspace provisioning, owner/admin member management, or authentication. Those must be implemented in the trusted server layer before onboarding real tenants. Do not treat enabling RLS alone as a complete security review.

## Applying migrations

- Apply migrations in order to a disposable development database first.
- Verify that a user with no membership cannot read or mutate another workspace.
- Verify that a member cannot switch workspace IDs without membership.
- Verify rollback and restore procedures before production.
- Never run the initial schema or migrations directly against production without a reviewed backup and deployment window.
