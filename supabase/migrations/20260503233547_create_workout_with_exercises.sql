create or replace function public.create_workout_with_exercises(
  p_name text,
  p_day_of_week int[],
  p_exercises jsonb
) returns uuid
language plpgsql
security invoker
as $$
declare
  v_workout_id uuid;
  v_item jsonb;
begin
  insert into public.workouts (name, user_id, day_of_week)
  values (p_name, auth.uid(), p_day_of_week)
  returning id into v_workout_id;

  for v_item in select * from jsonb_array_elements(p_exercises)
  loop
    insert into public.workout_exercises (
      workout_id, exercise_id, "order", target_sets, target_reps, rest_seconds
    ) values (
      v_workout_id,
      (v_item->>'exercise_id')::uuid,
      (v_item->>'order')::int,
      coalesce((v_item->>'target_sets')::int, 3),
      coalesce((v_item->>'target_reps')::int, 12),
      coalesce((v_item->>'rest_seconds')::int, 90)
    );
  end loop;

  return v_workout_id;
end;
$$;
