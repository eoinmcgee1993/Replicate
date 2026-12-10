-- Initial PostgreSQL schema outline. Apply via reviewed migrations, not ad-hoc production SQL.
create extension if not exists pgcrypto;

create table if not exists workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  timezone text not null default 'UTC',
  locale text not null default 'en',
  status text not null default 'active' check (status in ('active','suspended','closed')),
  created_at timestamptz not null default now()
);

create table if not exists workspace_members (
  workspace_id uuid not null references workspaces(id) on delete cascade,
  user_id text not null,
  role text not null check (role in ('owner','admin','operator','viewer')),
  created_at timestamptz not null default now(),
  primary key (workspace_id, user_id)
);

create table if not exists agent_profiles (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  name text not null,
  role text not null check (role in ('receptionist','sales_assistant','appointment_setter','customer_support','lead_qualifier','executive_assistant')),
  config jsonb not null default '{}'::jsonb,
  version integer not null default 1,
  status text not null default 'draft' check (status in ('draft','testing','active','paused','archived')),
  created_at timestamptz not null default now(),
  unique (workspace_id, id)
);

create table if not exists contacts (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  display_name text,
  phone_e164 text,
  email text,
  source text,
  source_recorded_at timestamptz,
  preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (workspace_id, id)
);

create table if not exists suppression_entries (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  destination_hash text not null,
  channel text not null check (channel in ('voice','sms','email')),
  reason text not null,
  created_at timestamptz not null default now(),
  unique (workspace_id, destination_hash, channel)
);

create table if not exists calls (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  agent_profile_id uuid,
  provider text,
  provider_call_id text,
  direction text not null check (direction in ('inbound','outbound')),
  status text not null,
  outcome text,
  started_at timestamptz,
  ended_at timestamptz,
  duration_seconds integer,
  cost_minor_units bigint,
  cost_currency char(3),
  retention_until timestamptz,
  created_at timestamptz not null default now(),
  unique (provider, provider_call_id)
);

create index if not exists calls_workspace_created_idx on calls(workspace_id, created_at desc);
create index if not exists contacts_workspace_phone_idx on contacts(workspace_id, phone_e164);

create table if not exists contact_permissions (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  contact_id uuid not null,
  channel text not null check (channel in ('voice','sms','email')),
  purpose text not null,
  jurisdiction char(2),
  evidence_type text not null,
  evidence_reference text,
  captured_at timestamptz,
  expires_at timestamptz,
  withdrawn_at timestamptz,
  created_at timestamptz not null default now(),
  foreign key (workspace_id, contact_id) references contacts(workspace_id, id)
);

create table if not exists audit_events (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references workspaces(id) on delete cascade,
  actor_type text not null check (actor_type in ('user','agent','system','provider')),
  actor_id text,
  action text not null,
  target_type text,
  target_id text,
  decision text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists permissions_workspace_contact_idx on contact_permissions(workspace_id, contact_id, channel, purpose);
create index if not exists audit_workspace_created_idx on audit_events(workspace_id, created_at desc);
