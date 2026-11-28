-- One row per (session, exercise, set number): makes set saves idempotent so a
-- re-tap after an ambiguous network timeout updates instead of duplicating.
create unique index if not exists session_sets_session_exercise_set_key
  on public.session_sets (session_id, exercise_id, set_number);
