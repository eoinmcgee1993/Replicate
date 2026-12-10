-- Workspace isolation baseline for PostgreSQL.
-- The trusted server MUST set app.user_id and app.workspace_id with SET LOCAL
-- inside each transaction after authenticating the request. Never expose the
-- database credential or permit untrusted clients to set these values directly.

create or replace function app_is_workspace_member(target_workspace uuid)
returns boolean
language sql
stable
security definer
set search_path = pg_catalog, public
set row_security = off
as $$
  select exists (
    select 1
    from public.workspace_members wm
    where wm.workspace_id = target_workspace
      and wm.user_id = nullif(current_setting('app.user_id', true), '')
  );
$$;

revoke all on function app_is_workspace_member(uuid) from public;
grant execute on function app_is_workspace_member(uuid) to public;

alter table workspaces enable row level security;
alter table workspace_members enable row level security;
alter table agent_profiles enable row level security;
alter table contacts enable row level security;
alter table suppression_entries enable row level security;
alter table calls enable row level security;
alter table contact_permissions enable row level security;
alter table audit_events enable row level security;

create policy workspace_member_read on workspaces
  for select using (
    id = nullif(current_setting('app.workspace_id', true), '')::uuid
    and app_is_workspace_member(id)
  );

create policy workspace_member_read on workspace_members
  for select using (app_is_workspace_member(workspace_id));

create policy workspace_member_read on agent_profiles
  for all using (
    workspace_id = nullif(current_setting('app.workspace_id', true), '')::uuid
    and app_is_workspace_member(workspace_id)
  ) with check (
    workspace_id = nullif(current_setting('app.workspace_id', true), '')::uuid
    and app_is_workspace_member(workspace_id)
  );

create policy workspace_member_read on contacts
  for all using (
    workspace_id = nullif(current_setting('app.workspace_id', true), '')::uuid
    and app_is_workspace_member(workspace_id)
  ) with check (
    workspace_id = nullif(current_setting('app.workspace_id', true), '')::uuid
    and app_is_workspace_member(workspace_id)
  );

create policy workspace_member_read on suppression_entries
  for all using (
    workspace_id = nullif(current_setting('app.workspace_id', true), '')::uuid
    and app_is_workspace_member(workspace_id)
  ) with check (
    workspace_id = nullif(current_setting('app.workspace_id', true), '')::uuid
    and app_is_workspace_member(workspace_id)
  );

create policy workspace_member_read on calls
  for all using (
    workspace_id = nullif(current_setting('app.workspace_id', true), '')::uuid
    and app_is_workspace_member(workspace_id)
  ) with check (
    workspace_id = nullif(current_setting('app.workspace_id', true), '')::uuid
    and app_is_workspace_member(workspace_id)
  );

create policy workspace_member_read on contact_permissions
  for all using (
    workspace_id = nullif(current_setting('app.workspace_id', true), '')::uuid
    and app_is_workspace_member(workspace_id)
  ) with check (
    workspace_id = nullif(current_setting('app.workspace_id', true), '')::uuid
    and app_is_workspace_member(workspace_id)
  );

create policy workspace_member_read on audit_events
  for all using (
    workspace_id = nullif(current_setting('app.workspace_id', true), '')::uuid
    and app_is_workspace_member(workspace_id)
  ) with check (
    workspace_id = nullif(current_setting('app.workspace_id', true), '')::uuid
    and app_is_workspace_member(workspace_id)
  );
