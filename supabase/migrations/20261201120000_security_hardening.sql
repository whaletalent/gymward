-- Security hardening from the code review. The blanket table grants in cloud_api_grants make
-- RLS the only gate, and several policies were wider than the app needs:
--
-- 1. XP and achievements were client-writable. finish_workout_session ran as the caller, so
--    user_stats had an UPDATE policy and user_achievements an INSERT policy for it, and any
--    user could set their own total_xp or insert any badge. The RPC now runs as definer (it
--    already checks that the session belongs to auth.uid()) and clients lose both write paths.
-- 2. A session could be finished more than once, earning its XP and PRs again each time.
-- 3. Clients could insert or update started_at/finished_at/duration_sec directly, faking a
--    history that streaks and achievements then count. They may now write only what the app
--    writes: workout_id, user_id and notes.
-- 4. A friend-request recipient could rewrite requester_id while accepting, befriending anyone.
-- 5. Every signed-in user could read every profile's assessment (weight, height, birth date,
--    sex, goal, postural conditions). Other users now see only the public columns; the owner
--    reads their own assessment through get_my_assessment().
-- 6. current_streak_weeks is only written when a workout is finished, so a streak never
--    decayed. live_streak_weeks computes it at read time.

-- 1 + 2 ---------------------------------------------------------------------------------------
alter function public.finish_workout_session(uuid)
  security definer
  set search_path = public, pg_temp;
revoke execute on function public.finish_workout_session(uuid) from public, anon;
grant execute on function public.finish_workout_session(uuid) to authenticated;

drop policy if exists "user_stats_update_own" on public.user_stats;
drop policy if exists "user_achievements_insert_own" on public.user_achievements;
revoke insert, update, delete on public.user_stats from anon, authenticated;
revoke insert, update, delete on public.user_achievements from anon, authenticated;
revoke insert, update, delete on public.achievements from anon, authenticated;

create or replace function public.forbid_refinish()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if old.finished_at is not null and new.finished_at is distinct from old.finished_at then
    -- 55000 object_not_in_prerequisite_state: the app treats it as "already finished".
    raise exception 'Session already finished' using errcode = '55000';
  end if;
  return new;
end;
$$;

drop trigger if exists workout_sessions_forbid_refinish on public.workout_sessions;
create trigger workout_sessions_forbid_refinish
  before update of finished_at on public.workout_sessions
  for each row execute function public.forbid_refinish();

-- 3 -------------------------------------------------------------------------------------------
revoke insert, update on public.workout_sessions from anon, authenticated;
grant insert (workout_id, user_id, notes) on public.workout_sessions to authenticated;
grant update (notes) on public.workout_sessions to authenticated;

-- 4 -------------------------------------------------------------------------------------------
revoke update on public.friendships from anon, authenticated;
grant update (status, responded_at) on public.friendships to authenticated;

-- 5 -------------------------------------------------------------------------------------------
-- Column privileges: the public_profiles view, get_leaderboard, get_user_rank and
-- is_username_available (all security invoker) read only these columns.
revoke select on public.profiles from anon, authenticated;
grant select (id, name, username, avatar_url, created_at, updated_at)
  on public.profiles to authenticated;

create or replace function public.get_my_assessment()
returns table (
  weight_kg               numeric,
  height_cm               numeric,
  birth_date              date,
  biological_sex          text,
  activity_level          text,
  goal                    text,
  training_experience     text,
  postural_conditions     text[],
  assessment_completed_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select p.weight_kg, p.height_cm, p.birth_date, p.biological_sex, p.activity_level, p.goal,
         p.training_experience, p.postural_conditions, p.assessment_completed_at
  from public.profiles p
  where p.id = auth.uid();
$$;

revoke execute on function public.get_my_assessment() from public, anon;
grant execute on function public.get_my_assessment() to authenticated;

-- 6 -------------------------------------------------------------------------------------------
-- Definer so other users' streaks (shown on public profiles) are computed past the
-- owner-only RLS on workout_sessions. It returns only a count, which was already public.
create or replace function public.live_streak_weeks(public.user_stats)
returns int
language sql
stable
security definer
set search_path = public
as $$
  select public.compute_current_streak($1.user_id);
$$;

revoke execute on function public.live_streak_weeks(public.user_stats) from public, anon;
grant execute on function public.live_streak_weeks(public.user_stats) to authenticated;

create or replace view public.public_profiles with (security_invoker = on) as
select
  p.id, p.username, p.name,
  coalesce(us.total_xp, 0)              as total_xp,
  coalesce(public.live_streak_weeks(us), 0) as current_streak_weeks,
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
