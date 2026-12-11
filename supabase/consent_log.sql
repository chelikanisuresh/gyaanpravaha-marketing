-- Consent log for gyaanpravaha.com (DPDP Act 2023, s.6(10))
-- Run once in the Supabase SQL editor. Insert-only for the public site; no read access via the anon key.

create table if not exists public.consent_log (
  id          bigint generated always as identity primary key,
  consent_id  text        not null,           -- random id held in the visitor's consent cookie
  version     text        not null,           -- consent notice version
  analytics   boolean     not null,
  marketing   boolean     not null,
  action      text        not null check (action in ('accept_all','reject_all','custom')),
  page        text,
  created_at  timestamptz not null default now()
);

create index if not exists consent_log_consent_id_idx on public.consent_log (consent_id);

alter table public.consent_log enable row level security;

drop policy if exists "anon can insert consent" on public.consent_log;
create policy "anon can insert consent"
  on public.consent_log for insert
  to anon
  with check (true);

-- Deliberately NO select/update/delete policy for anon: the log is read only via the service role / dashboard.
