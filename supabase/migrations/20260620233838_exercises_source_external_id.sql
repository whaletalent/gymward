alter table public.exercises
  add column if not exists source      text,
  add column if not exists external_id text;

create unique index if not exists exercises_external_id_key
  on public.exercises (external_id)
  where external_id is not null;

update public.exercises set source = 'curated' where source is null;
