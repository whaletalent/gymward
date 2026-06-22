-- Drop the superseded create_workout_with_exercises RPC.
--
-- The workout editor now persists via save_workout (which assigns workouts.position
-- and handles target_weight/duration_minutes). The old RPC never set position, so a
-- workout created through it would sort last (NULLs last) under fetchWorkouts' new
-- ORDER BY position and could not be reordered into place. Its only TS callers
-- (createWorkout / useCreateWorkout) were removed in this change, leaving it dead.

drop function if exists public.create_workout_with_exercises(p_name text, p_day_of_week integer[], p_exercises jsonb);
