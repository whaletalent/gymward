-- Composite partial index para queries por (user_id, week) em sessões finalizadas.
-- Usado por compute_current_streak e finish_workout_session (P2T3).
create index if not exists workout_sessions_user_finished_idx
  on public.workout_sessions (user_id, started_at)
  where finished_at is not null;

-- compute_level(xp): inverso de XP_total(N) = 100 × (N-1)^1.7
-- Level(xp) = floor((xp / 100)^(1/1.7)) + 1, mínimo 1.
create or replace function public.compute_level(p_xp numeric)
returns int
language sql
immutable
as $$
  select greatest(1, floor(power(greatest(p_xp, 0)::numeric / 100.0, 1.0/1.7))::int + 1)
$$;

-- compute_current_streak(user_id): nº de semanas ISO consecutivas com >= 3 finished workouts,
-- terminando na semana mais recente qualificada.
create or replace function public.compute_current_streak(p_user_id uuid)
returns int
language plpgsql
stable
as $$
declare
  v_count int := 0;
  v_week timestamptz := date_trunc('week', now());
  v_qualified boolean;
begin
  -- Semana atual em progresso: se nao qualificou, comeca pela semana passada
  select count(*) >= 3 into v_qualified
  from public.workout_sessions
  where user_id = p_user_id and finished_at is not null
    and date_trunc('week', started_at) = v_week;

  if not v_qualified then
    v_week := v_week - interval '1 week';
  end if;

  -- Walk para tras contando semanas consecutivas qualificadas
  loop
    -- Safety cap: 520 weeks = 10 years. Prevents pathological data from causing runaway scan.
    exit when v_count >= 520;

    select count(*) >= 3 into v_qualified
    from public.workout_sessions
    where user_id = p_user_id and finished_at is not null
      and date_trunc('week', started_at) = v_week;

    exit when not v_qualified;
    v_count := v_count + 1;
    v_week := v_week - interval '1 week';
  end loop;

  return v_count;
end;
$$;
