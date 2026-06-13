-- =========================================================================
-- profiles: adiciona username (nullable, único case-insensitive, formato)
-- =========================================================================
alter table public.profiles add column username text;

alter table public.profiles
  add constraint profiles_username_format
  check (username is null or username ~ '^[a-z0-9_]{3,20}$');

create unique index profiles_username_lower_idx
  on public.profiles (lower(username));

-- =========================================================================
-- friendships: amizade mútua (pedido + aceite)
-- =========================================================================
create table public.friendships (
  id            uuid primary key default gen_random_uuid(),
  requester_id  uuid not null references auth.users(id) on delete cascade,
  addressee_id  uuid not null references auth.users(id) on delete cascade,
  status        text not null default 'pending',
  created_at    timestamptz not null default now(),
  responded_at  timestamptz,
  constraint friendships_no_self check (requester_id <> addressee_id),
  -- v1: sem estado 'rejected'/'blocked' — recusar/desfazer amizade = deletar a linha
  constraint friendships_status check (status in ('pending','accepted')),
  -- v1: unique direcional; duplicata reversa (B,A) é evitada na camada de serviço (sendFriendRequest aceita o pedido reverso). Janela de corrida aceita no v1.
  unique (requester_id, addressee_id)
);

create index friendships_requester_idx on public.friendships (requester_id);
create index friendships_addressee_idx on public.friendships (addressee_id);

-- =========================================================================
-- RLS — abrir LEITURA nas tabelas públicas (tudo público no v1)
-- =========================================================================
create policy "profiles_select_all" on public.profiles
  for select to authenticated using (true);

create policy "user_stats_select_all" on public.user_stats
  for select to authenticated using (true);

create policy "user_achievements_select_all" on public.user_achievements
  for select to authenticated using (true);

-- friendships RLS
alter table public.friendships enable row level security;

create policy "friendships_select_own" on public.friendships
  for select using (requester_id = auth.uid() or addressee_id = auth.uid());

create policy "friendships_insert_own" on public.friendships
  for insert with check (requester_id = auth.uid() and status = 'pending');

create policy "friendships_update_addressee" on public.friendships
  for update using (addressee_id = auth.uid()) with check (addressee_id = auth.uid() and status = 'accepted');

create policy "friendships_delete_either" on public.friendships
  for delete using (requester_id = auth.uid() or addressee_id = auth.uid());

-- =========================================================================
-- View public_profiles: profiles + user_stats (LEFT JOIN + coalesce)
-- security_invoker=on -> respeita o RLS (já aberto) das tabelas-base
-- =========================================================================
create view public.public_profiles with (security_invoker = on) as
select
  p.id,
  p.username,
  p.name,
  coalesce(us.total_xp, 0)              as total_xp,
  coalesce(us.current_streak_weeks, 0)  as current_streak_weeks,
  coalesce(us.longest_streak_weeks, 0)  as longest_streak_weeks,
  coalesce(us.total_workouts, 0)        as total_workouts,
  coalesce(us.total_volume_kg, 0)       as total_volume_kg,
  coalesce(us.unique_exercises, 0)      as unique_exercises,
  coalesce(us.total_pr_events, 0)       as total_pr_events,
  us.last_workout_at
from public.profiles p
left join public.user_stats us on us.user_id = p.id;

grant select on public.public_profiles to authenticated;
