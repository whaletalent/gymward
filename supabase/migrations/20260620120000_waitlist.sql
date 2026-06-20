-- maxxrep/supabase/migrations/20260620120000_waitlist.sql

create table public.waitlist (
  id          uuid primary key default gen_random_uuid(),
  email       text not null unique,
  source      text not null default 'landing',
  created_at  timestamptz not null default now()
);

create index waitlist_created_at_idx on public.waitlist (created_at);

alter table public.waitlist enable row level security;

-- Sem policy de insert para anon/authenticated:
-- a escrita acontece somente via service role (Route Handler do gainup-web),
-- que bypassa RLS. Leitura também fica restrita (somente service role).
