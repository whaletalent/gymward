-- =========================================================================
-- Fórmula de level com fonte única no Postgres.
-- Antes: compute_level() aqui + cópia em app/src/utils/xp.ts (risco de drift).
-- Agora: o servidor entrega level + limites de XP do level; o app só desenha.
--   XP_total para começar o level N = ceil(100 × (N-1)^1.7)  (menor xp com compute_level = N)
--   Level(xp) = floor((xp/100)^(1/1.7)) + 1, mínimo 1   (compute_level, inalterado)
-- =========================================================================

create or replace function public.xp_for_level_start(p_level int)
returns int
language sql
immutable
as $$
  select case when p_level <= 1 then 0
              else ceil(100 * power((p_level - 1)::numeric, 1.7))::int end
$$;

-- Computed fields do PostgREST sobre user_stats: select=*,level,level_xp_start,level_xp_next
create or replace function public.level(public.user_stats)
returns int language sql stable
as $$ select public.compute_level($1.total_xp) $$;

create or replace function public.level_xp_start(public.user_stats)
returns int language sql stable
as $$ select public.xp_for_level_start(public.compute_level($1.total_xp)) $$;

create or replace function public.level_xp_next(public.user_stats)
returns int language sql stable
as $$ select public.xp_for_level_start(public.compute_level($1.total_xp) + 1) $$;

-- public_profiles ganha as mesmas 3 colunas (adicionadas no fim: create or replace view permite)
create or replace view public.public_profiles with (security_invoker = on) as
select
  p.id, p.username, p.name,
  coalesce(us.total_xp, 0)              as total_xp,
  coalesce(us.current_streak_weeks, 0)  as current_streak_weeks,
  coalesce(us.longest_streak_weeks, 0)  as longest_streak_weeks,
  coalesce(us.total_workouts, 0)        as total_workouts,
  coalesce(us.total_volume_kg, 0)       as total_volume_kg,
  coalesce(us.unique_exercises, 0)      as unique_exercises,
  coalesce(us.total_pr_events, 0)       as total_pr_events,
  us.last_workout_at,
  p.avatar_url,
  public.compute_level(coalesce(us.total_xp, 0))                                as level,
  public.xp_for_level_start(public.compute_level(coalesce(us.total_xp, 0)))     as level_xp_start,
  public.xp_for_level_start(public.compute_level(coalesce(us.total_xp, 0)) + 1) as level_xp_next
from public.profiles p
left join public.user_stats us on us.user_id = p.id;

notify pgrst, 'reload schema';
