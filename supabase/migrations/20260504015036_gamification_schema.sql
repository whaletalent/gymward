-- =========================================================================
-- user_stats: contadores denormalizados, 1 linha por user
-- =========================================================================
create table public.user_stats (
  user_id              uuid primary key references auth.users(id) on delete cascade,
  total_xp             int not null default 0,
  current_streak_weeks int not null default 0,
  longest_streak_weeks int not null default 0,
  total_workouts       int not null default 0,
  total_volume_kg      numeric not null default 0,
  unique_exercises     int not null default 0,
  muscle_groups        text[] not null default '{}',
  total_pr_events      int not null default 0,
  last_workout_at      timestamptz,
  updated_at           timestamptz not null default now()
);

-- =========================================================================
-- achievements: catálogo (seed inline no fim desta migration)
-- =========================================================================
create table public.achievements (
  id           text primary key,
  name         text not null,
  description  text not null,
  category     text not null,
  tier         text not null,
  threshold    numeric not null,
  xp_reward    int not null,
  icon         text not null default '🏆',
  sort_order   int not null
);

alter table public.achievements
  add constraint achievements_category_check
    check (category in ('volume','frequency','streak','variety','coverage','pr','custom')),
  add constraint achievements_tier_check
    check (tier in ('bronze','silver','gold','platinum'));

-- =========================================================================
-- user_achievements: junction
-- =========================================================================
create table public.user_achievements (
  user_id        uuid not null references auth.users(id) on delete cascade,
  achievement_id text not null references public.achievements(id),
  unlocked_at    timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

create index user_achievements_user_id_idx on public.user_achievements (user_id);

-- =========================================================================
-- Adicionar is_pr a session_sets
-- =========================================================================
alter table public.session_sets add column is_pr boolean not null default false;

-- =========================================================================
-- RLS
-- =========================================================================
alter table public.user_stats         enable row level security;
alter table public.achievements       enable row level security;
alter table public.user_achievements  enable row level security;

-- Note: no INSERT policy on user_stats by design.
-- Rows are created exclusively by handle_new_user() trigger (security definer, bypasses RLS)
-- and by the migration backfill below. The finish_workout_session RPC only does UPDATEs.
create policy "user_stats_select_own" on public.user_stats
  for select using (auth.uid() = user_id);

create policy "user_stats_update_own" on public.user_stats
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "achievements_select_all" on public.achievements
  for select to authenticated using (true);

create policy "user_achievements_select_own" on public.user_achievements
  for select using (auth.uid() = user_id);

-- =========================================================================
-- Estender handle_new_user pra criar user_stats junto com profile
-- =========================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1))
  );

  insert into public.user_stats (user_id) values (new.id);

  return new;
end;
$$;

-- Backfill: cria user_stats pra usuários existentes que não têm
insert into public.user_stats (user_id)
select id from auth.users
where id not in (select user_id from public.user_stats);

-- =========================================================================
-- Seed do catálogo de achievements (24 linhas)
-- =========================================================================
insert into public.achievements (id, name, description, category, tier, threshold, xp_reward, icon, sort_order) values
  ('volume_1k',         'Levantando Pesos',     'Levante 1.000 kg no total acumulado',          'volume',    'bronze',   1000,    100, '🥉', 10),
  ('volume_10k',        'Tonelada',             'Levante 10.000 kg no total acumulado',         'volume',    'silver',   10000,   200, '🥈', 11),
  ('volume_100k',       'Cem Toneladas',        'Levante 100.000 kg no total acumulado',        'volume',    'gold',     100000,  500, '🥇', 12),
  ('volume_1m',         'Milhão',               'Levante 1.000.000 kg no total acumulado',      'volume',    'platinum', 1000000, 1000,'💎', 13),
  ('frequency_1',       'Primeiro Treino',      'Finalize seu 1º treino',                       'frequency', 'bronze',   1,       50,  '🥉', 20),
  ('frequency_10',      'Iniciante Dedicado',   'Finalize 10 treinos',                          'frequency', 'bronze',   10,      100, '🥉', 21),
  ('frequency_50',      'Habituado',            'Finalize 50 treinos',                          'frequency', 'silver',   50,      200, '🥈', 22),
  ('frequency_100',     'Centurião',            'Finalize 100 treinos',                         'frequency', 'gold',     100,     500, '🥇', 23),
  ('frequency_250',     'Veterano',             'Finalize 250 treinos',                         'frequency', 'platinum', 250,     1000,'💎', 24),
  ('streak_4w',         'Mês Inteiro',          '4 semanas consecutivas com 3+ treinos',        'streak',    'bronze',   4,       100, '🥉', 30),
  ('streak_12w',        'Trimestre',            '12 semanas consecutivas com 3+ treinos',       'streak',    'silver',   12,      200, '🥈', 31),
  ('streak_26w',        'Semestre',             '26 semanas consecutivas com 3+ treinos',       'streak',    'gold',     26,      500, '🥇', 32),
  ('streak_52w',        'Ano de Disciplina',    '52 semanas consecutivas com 3+ treinos',       'streak',    'platinum', 52,      1000,'💎', 33),
  ('variety_5',         'Explorador',           'Realize 5 exercícios únicos',                  'variety',   'bronze',   5,       100, '🥉', 40),
  ('variety_25',        'Curioso',              'Realize 25 exercícios únicos',                 'variety',   'silver',   25,      200, '🥈', 41),
  ('variety_50',        'Eclético',             'Realize 50 exercícios únicos',                 'variety',   'gold',     50,      500, '🥇', 42),
  ('variety_75',        'Mestre dos Movimentos','Realize 75 exercícios únicos',                 'variety',   'platinum', 75,      1000,'💎', 43),
  ('coverage_all',      'Corpo Todo',           'Treine todos os 11 grupos musculares',         'coverage',  'gold',     11,      500, '🥇', 50),
  ('pr_1',              'Novo Recorde',         'Bata seu primeiro PR (peso × reps)',           'pr',        'bronze',   1,       100, '🥉', 60),
  ('pr_10',             'Quebrador de Marcas',  'Bata 10 PRs',                                  'pr',        'silver',   10,      200, '🥈', 61),
  ('pr_50',             'Caça-PRs',             'Bata 50 PRs',                                  'pr',        'gold',     50,      500, '🥇', 62),
  ('custom_1',          'Criador',              'Crie 1 exercício custom',                      'custom',    'bronze',   1,       100, '🥉', 70),
  ('custom_5',          'Inventor',             'Crie 5 exercícios custom',                     'custom',    'silver',   5,       200, '🥈', 71),
  ('custom_10',         'Coreógrafo',           'Crie 10 exercícios custom',                    'custom',    'gold',     10,      500, '🥇', 72);
