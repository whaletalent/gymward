-- =========================================================================
-- profiles  (1:1 com auth.users)
-- =========================================================================
create table public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- Trigger: ao criar usuário em auth.users, espelha em profiles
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
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =========================================================================
-- exercises  (públicos + customs do usuário)
-- =========================================================================
create table public.exercises (
  id                  uuid primary key default gen_random_uuid(),
  name                text not null,
  muscle_group        text not null,
  secondary_muscles   text[] not null default '{}',
  equipment           text not null,
  category            text not null,
  difficulty          text not null,
  instructions        text not null default '',
  tips                text[] not null default '{}',
  image_url           text,
  is_custom           boolean not null default false,
  created_by_id       uuid references auth.users(id) on delete cascade,
  created_at          timestamptz not null default now()
);

create index exercises_muscle_group_idx on public.exercises (muscle_group);
create index exercises_equipment_idx     on public.exercises (equipment);
create index exercises_category_idx      on public.exercises (category);

-- =========================================================================
-- workouts
-- =========================================================================
create table public.workouts (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  user_id     uuid not null references auth.users(id) on delete cascade,
  day_of_week int[] not null default '{}',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index workouts_user_id_idx on public.workouts (user_id);

-- =========================================================================
-- workout_exercises
-- =========================================================================
create table public.workout_exercises (
  id              uuid primary key default gen_random_uuid(),
  workout_id      uuid not null references public.workouts(id) on delete cascade,
  exercise_id     uuid not null references public.exercises(id),
  "order"         int not null,
  target_sets     int not null default 3,
  target_reps     int not null default 12,
  rest_seconds    int not null default 90,
  notes           text not null default '',
  superset_group  int,
  unique (workout_id, "order")
);

create index workout_exercises_workout_id_idx on public.workout_exercises (workout_id);

-- =========================================================================
-- workout_sessions
-- =========================================================================
create table public.workout_sessions (
  id            uuid primary key default gen_random_uuid(),
  workout_id    uuid not null references public.workouts(id),
  user_id       uuid not null references auth.users(id) on delete cascade,
  started_at    timestamptz not null default now(),
  finished_at   timestamptz,
  duration_sec  int,
  notes         text not null default ''
);

create index workout_sessions_user_id_idx    on public.workout_sessions (user_id);
create index workout_sessions_workout_id_idx on public.workout_sessions (workout_id);

-- =========================================================================
-- session_sets
-- =========================================================================
create table public.session_sets (
  id              uuid primary key default gen_random_uuid(),
  session_id      uuid not null references public.workout_sessions(id) on delete cascade,
  exercise_id     uuid not null references public.exercises(id),
  set_number      int not null,
  type            text not null default 'Normal',
  target_reps     int,
  target_weight   numeric,
  actual_reps     int,
  actual_weight   numeric,
  completed       boolean not null default false,
  rpe             int,
  created_at      timestamptz not null default now()
);

create index session_sets_session_id_idx on public.session_sets (session_id);

-- =========================================================================
-- Row Level Security
-- =========================================================================
alter table public.profiles           enable row level security;
alter table public.exercises          enable row level security;
alter table public.workouts           enable row level security;
alter table public.workout_exercises  enable row level security;
alter table public.workout_sessions   enable row level security;
alter table public.session_sets       enable row level security;

-- profiles: dono lê e atualiza
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

-- exercises: qualquer autenticado lê não-custom OU os próprios customs;
-- só pode inserir custom próprio
create policy "exercises_select" on public.exercises
  for select to authenticated using (
    is_custom = false or created_by_id = auth.uid()
  );

create policy "exercises_insert_custom" on public.exercises
  for insert to authenticated with check (
    is_custom = true and created_by_id = auth.uid()
  );

-- workouts: CRUD restrito ao dono
create policy "workouts_select_own" on public.workouts
  for select using (auth.uid() = user_id);
create policy "workouts_insert_own" on public.workouts
  for insert with check (auth.uid() = user_id);
create policy "workouts_update_own" on public.workouts
  for update using (auth.uid() = user_id);
create policy "workouts_delete_own" on public.workouts
  for delete using (auth.uid() = user_id);

-- workout_exercises: CRUD via dono do workout-pai
create policy "workout_exercises_all_via_parent" on public.workout_exercises
  for all using (
    exists (select 1 from public.workouts w
            where w.id = workout_id and w.user_id = auth.uid())
  ) with check (
    exists (select 1 from public.workouts w
            where w.id = workout_id and w.user_id = auth.uid())
  );

-- workout_sessions: CRUD restrito ao dono
create policy "workout_sessions_all_own" on public.workout_sessions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- session_sets: CRUD via dono da session-pai
create policy "session_sets_all_via_parent" on public.session_sets
  for all using (
    exists (select 1 from public.workout_sessions s
            where s.id = session_id and s.user_id = auth.uid())
  ) with check (
    exists (select 1 from public.workout_sessions s
            where s.id = session_id and s.user_id = auth.uid())
  );
