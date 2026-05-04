-- Policy required by finish_workout_session RPC (security invoker, runs as the user).
-- Without this, the achievement-unlock INSERT silently fails with RLS denial.
create policy "user_achievements_insert_own" on public.user_achievements
  for insert with check (auth.uid() = user_id);

create or replace function public.finish_workout_session(p_session_id uuid)
returns jsonb
language plpgsql
security invoker
as $$
declare
  v_user_id uuid;
  v_started_at timestamptz;
  v_duration_sec int;

  -- Constants (XP economy)
  c_xp_per_set       constant int := 10;
  c_xp_per_workout   constant int := 100;
  c_xp_weekly_bonus  constant int := 50;

  -- XP breakdown
  v_xp_sets int := 0;
  v_xp_workout int := c_xp_per_workout;
  v_xp_streak int := 0;
  v_xp_achievements int := 0;
  v_xp_total int := 0;

  -- Counters
  v_set_count int;
  v_session_volume numeric;
  v_workouts_in_week int;

  -- Aggregated stats (após esta sessão contar)
  v_new_total_workouts int;
  v_new_total_volume numeric;
  v_new_unique_exer int;
  v_new_muscle_groups text[];
  v_new_groups_count int;
  v_new_streak int;
  v_custom_count int;
  v_new_pr_count int := 0;
  v_new_total_pr int;
  v_new_total_xp int;

  -- Level
  v_level_before int;
  v_level_after int;

  -- Output
  v_unlocked_json jsonb := '[]'::jsonb;
begin
  -- 1) Valida ownership e pega started_at
  select user_id, started_at
  into v_user_id, v_started_at
  from public.workout_sessions
  where id = p_session_id;

  if v_user_id is null then
    raise exception 'Session not found' using errcode = '22023';
  end if;

  if v_user_id != auth.uid() then
    raise exception 'Not authorized' using errcode = '42501';
  end if;

  -- Lock user_stats row to serialize concurrent finish_workout_session calls per user
  -- (prevents read-modify-write races when user finishes 2 sessions ~simultaneously)
  perform 1 from public.user_stats where user_id = v_user_id for update;

  -- 2) Marca sessão como finalizada
  v_duration_sec := greatest(0, extract(epoch from (now() - v_started_at))::int);

  update public.workout_sessions
  set finished_at = now(), duration_sec = v_duration_sec
  where id = p_session_id;

  -- 3) Detecta PRs: para cada exercício na sessão, melhor (peso × reps) >
  --    melhor histórico anterior do mesmo user+exercise?
  create temp table tmp_new_prs on commit drop as
  with session_best as (
    select exercise_id, max(actual_weight * actual_reps) as vol
    from public.session_sets
    where session_id = p_session_id and completed
      and actual_weight is not null and actual_reps is not null
    group by exercise_id
  ),
  historical_best as (
    select ss.exercise_id, max(ss.actual_weight * ss.actual_reps) as vol
    from public.session_sets ss
    join public.workout_sessions ws on ws.id = ss.session_id
    where ws.user_id = v_user_id
      and ws.id != p_session_id
      and ss.completed
      and ss.actual_weight is not null and ss.actual_reps is not null
    group by ss.exercise_id
  )
  select sb.exercise_id, sb.vol
  from session_best sb
  left join historical_best hb on hb.exercise_id = sb.exercise_id
  where sb.vol > coalesce(hb.vol, 0);

  select count(*) into v_new_pr_count from tmp_new_prs;

  -- Marca a PRIMEIRA set (menor set_number) por exercício de PR como is_pr=true.
  -- Tie-break: se 2 sets empatam no max volume, só a de set_number menor é flagada.
  update public.session_sets ss
  set is_pr = true
  where ss.id in (
    select distinct on (s.exercise_id) s.id
    from public.session_sets s
    join tmp_new_prs p on p.exercise_id = s.exercise_id
    where s.session_id = p_session_id
      and s.completed
      and s.actual_weight is not null and s.actual_reps is not null
      and s.actual_weight * s.actual_reps = p.vol
    order by s.exercise_id, s.set_number
  );

  -- 4) XP de séries + volume da sessão
  select
    count(*) filter (where completed),
    coalesce(sum(actual_weight * actual_reps) filter (where completed), 0)
  into v_set_count, v_session_volume
  from public.session_sets
  where session_id = p_session_id;

  v_xp_sets := v_set_count * c_xp_per_set;

  -- 5) Bônus de semana (+50 XP) se este foi o 3º treino da semana ISO atual
  select count(*) into v_workouts_in_week
  from public.workout_sessions
  where user_id = v_user_id and finished_at is not null
    and date_trunc('week', started_at) = date_trunc('week', v_started_at)
    and id != p_session_id;

  if v_workouts_in_week >= 2 then
    v_xp_streak := c_xp_weekly_bonus;
  end if;

  -- 6) Recompute aggregates após este treino contar
  select count(*) into v_new_total_workouts
  from public.workout_sessions
  where user_id = v_user_id and finished_at is not null;

  select coalesce(sum(actual_weight * actual_reps), 0)
  into v_new_total_volume
  from public.session_sets ss
  join public.workout_sessions ws on ws.id = ss.session_id
  where ws.user_id = v_user_id and ws.finished_at is not null and ss.completed
    and ss.actual_weight is not null and ss.actual_reps is not null;

  select count(distinct ss.exercise_id) into v_new_unique_exer
  from public.session_sets ss
  join public.workout_sessions ws on ws.id = ss.session_id
  where ws.user_id = v_user_id and ws.finished_at is not null and ss.completed;

  select coalesce(array_agg(distinct e.muscle_group), '{}')
  into v_new_muscle_groups
  from public.session_sets ss
  join public.workout_sessions ws on ws.id = ss.session_id
  join public.exercises e on e.id = ss.exercise_id
  where ws.user_id = v_user_id and ws.finished_at is not null and ss.completed;

  v_new_groups_count := coalesce(array_length(v_new_muscle_groups, 1), 0);

  select count(*) into v_custom_count
  from public.exercises
  where created_by_id = v_user_id and is_custom;

  v_new_streak := public.compute_current_streak(v_user_id);

  -- Total PR events: pre-existing total + new from this session
  select total_pr_events into v_new_total_pr
  from public.user_stats
  where user_id = v_user_id;
  v_new_total_pr := coalesce(v_new_total_pr, 0) + v_new_pr_count;

  -- 7) Identifica e insere achievements desbloqueados
  with newly_unlocked as (
    insert into public.user_achievements (user_id, achievement_id)
    select v_user_id, a.id
    from public.achievements a
    where not exists (
      select 1 from public.user_achievements ua
      where ua.user_id = v_user_id and ua.achievement_id = a.id
    )
    and (
      (a.category = 'volume'    and v_new_total_volume   >= a.threshold) or
      (a.category = 'frequency' and v_new_total_workouts >= a.threshold) or
      (a.category = 'streak'    and v_new_streak         >= a.threshold) or
      (a.category = 'variety'   and v_new_unique_exer    >= a.threshold) or
      (a.category = 'coverage'  and v_new_groups_count   >= a.threshold) or
      (a.category = 'pr'        and v_new_total_pr       >= a.threshold) or
      (a.category = 'custom'    and v_custom_count       >= a.threshold)
    )
    returning achievement_id
  )
  select
    coalesce(jsonb_agg(jsonb_build_object(
      'id', a.id,
      'name', a.name,
      'icon', a.icon,
      'tier', a.tier,
      'xp_reward', a.xp_reward
    ) order by a.sort_order), '[]'::jsonb),
    coalesce(sum(a.xp_reward), 0)
  into v_unlocked_json, v_xp_achievements
  from newly_unlocked nu
  join public.achievements a on a.id = nu.achievement_id;

  -- 8) Total de XP da sessão e level antes/depois
  v_xp_total := v_xp_sets + v_xp_workout + v_xp_streak + v_xp_achievements;

  select total_xp into v_new_total_xp
  from public.user_stats
  where user_id = v_user_id;
  v_new_total_xp := coalesce(v_new_total_xp, 0);

  v_level_before := public.compute_level(v_new_total_xp);
  v_level_after  := public.compute_level(v_new_total_xp + v_xp_total);

  -- 9) Atualiza user_stats
  update public.user_stats
  set
    total_xp             = v_new_total_xp + v_xp_total,
    current_streak_weeks = v_new_streak,
    longest_streak_weeks = greatest(longest_streak_weeks, v_new_streak),
    total_workouts       = v_new_total_workouts,
    total_volume_kg      = v_new_total_volume,
    unique_exercises     = v_new_unique_exer,
    muscle_groups        = v_new_muscle_groups,
    total_pr_events      = v_new_total_pr,
    last_workout_at      = now(),
    updated_at           = now()
  where user_id = v_user_id;

  -- 10) Retorna JSON com tudo que a Summary precisa
  return jsonb_build_object(
    'xp_breakdown', jsonb_build_object(
      'sets',         v_xp_sets,
      'workout',      v_xp_workout,
      'streak',       v_xp_streak,
      'achievements', v_xp_achievements
    ),
    'xp_total_gained',       v_xp_total,
    'achievements_unlocked', v_unlocked_json,
    'level_before',          v_level_before,
    'level_after',           v_level_after,
    'level_up',              v_level_after > v_level_before,
    'current_streak_weeks',  v_new_streak,
    'session_volume_kg',     v_session_volume,
    'duration_sec',          v_duration_sec
  );
end;
$$;
