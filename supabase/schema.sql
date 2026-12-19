-- Run in Supabase: SQL Editor > New query
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('join','contact')),
  role text,                -- farmer | buyer | transporter | cooperative | partner
  locale text not null,
  name text not null,
  country text,
  location text,
  phone text,
  email text,
  details text,
  consent boolean not null default false
);
-- No public policies: only the server (service role key) can read or write.
alter table public.submissions enable row level security;
