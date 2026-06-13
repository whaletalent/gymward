-- Melhor volume histórico (max peso×reps) por exercício do caller.
-- Espelha o historical_best usado em finish_workout_session. SECURITY INVOKER
-- (respeita o RLS dono-só de session_sets/workout_sessions).
create or replace function public.get_exercise_bests()
returns table (exercise_id uuid, best_volume numeric)
language sql
stable
security invoker
as $$
  select ss.exercise_id, max(ss.actual_weight * ss.actual_reps) as best_volume
  from public.session_sets ss
  join public.workout_sessions ws on ws.id = ss.session_id
  where ws.user_id = auth.uid()
    and ss.completed
    and ss.actual_weight is not null
    and ss.actual_reps is not null
  group by ss.exercise_id;
$$;
