-- Cardio na sessão: duração realizada em minutos.
--
-- Um exercício de cardio é registrado como 1 linha em session_sets com
-- actual_duration_min preenchido e actual_reps/actual_weight NULOS.
-- finish_workout_session não precisa mudar: XP conta count(*) filter (where completed)
-- (cardio ganha os mesmos 10 XP/set) e volume/PR filtram
-- actual_weight/actual_reps IS NOT NULL (cardio fica fora naturalmente).

alter table public.session_sets add column actual_duration_min integer;

comment on column public.session_sets.actual_duration_min is
  'Duração realizada em minutos (apenas sets de cardio; nulo para força).';
