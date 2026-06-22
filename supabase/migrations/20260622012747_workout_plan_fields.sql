alter table public.workout_exercises
  add column target_weight    numeric,
  add column duration_minutes int;

alter table public.workouts
  add column position int;

with ordered as (
  select id, row_number() over (partition by user_id order by created_at) as rn
  from public.workouts
)
update public.workouts w set position = o.rn from ordered o where o.id = w.id;

-- Cria ou atualiza um treino de forma atômica, substituindo seus exercícios na ordem dada.
create or replace function public.save_workout(
  p_workout_id uuid,
  p_name text,
  p_items jsonb
) returns uuid
language plpgsql
security invoker
as $$
declare
  v_workout_id uuid;
  v_item jsonb;
begin
  if p_workout_id is null then
    insert into public.workouts (name, user_id, position)
    values (
      p_name, auth.uid(),
      coalesce((select max(position) from public.workouts where user_id = auth.uid()), 0) + 1
    )
    returning id into v_workout_id;
  else
    update public.workouts set name = p_name, updated_at = now()
    where id = p_workout_id and user_id = auth.uid()
    returning id into v_workout_id;
    if v_workout_id is null then
      raise exception 'workout not found or not owned';
    end if;
    delete from public.workout_exercises where workout_id = v_workout_id;
  end if;

  for v_item in select * from jsonb_array_elements(p_items)
  loop
    insert into public.workout_exercises (
      workout_id, exercise_id, "order", target_sets, target_reps, rest_seconds,
      target_weight, duration_minutes
    ) values (
      v_workout_id,
      (v_item->>'exercise_id')::uuid,
      (v_item->>'order')::int,
      coalesce((v_item->>'target_sets')::int, 3),
      coalesce((v_item->>'target_reps')::int, 12),
      coalesce((v_item->>'rest_seconds')::int, 90),
      nullif(v_item->>'target_weight', '')::numeric,
      nullif(v_item->>'duration_minutes', '')::int
    );
  end loop;

  return v_workout_id;
end;
$$;

-- Persiste a ordem dos treinos: position = índice no array.
create or replace function public.reorder_workouts(p_ids uuid[])
returns void
language plpgsql
security invoker
as $$
declare
  v_id uuid;
  v_pos int := 0;
begin
  foreach v_id in array p_ids loop
    v_pos := v_pos + 1;
    update public.workouts set position = v_pos
    where id = v_id and user_id = auth.uid();
  end loop;
end;
$$;
