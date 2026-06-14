-- =========================================================================
-- profiles.avatar_url + recria public_profiles incluindo a coluna
-- =========================================================================
alter table public.profiles add column avatar_url text;

create or replace view public.public_profiles with (security_invoker = on) as
select
  p.id, p.username, p.name,
  coalesce(us.total_xp, 0)              as total_xp,
  coalesce(us.current_streak_weeks, 0)  as current_streak_weeks,
  coalesce(us.longest_streak_weeks, 0)  as longest_streak_weeks,
  coalesce(us.total_workouts, 0)        as total_workouts,
  coalesce(us.total_volume_kg, 0)       as total_volume_kg,
  coalesce(us.unique_exercises, 0)      as unique_exercises,
  coalesce(us.total_pr_events, 0)       as total_pr_events,
  us.last_workout_at,
  p.avatar_url
from public.profiles p
left join public.user_stats us on us.user_id = p.id;

-- =========================================================================
-- Bucket público de avatares + RLS de storage
-- =========================================================================
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

create policy "avatars_read_all" on storage.objects
  for select using (bucket_id = 'avatars');

create policy "avatars_insert_own" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "avatars_update_own" on storage.objects
  for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

create policy "avatars_delete_own" on storage.objects
  for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);

-- =========================================================================
-- get_leaderboard: incluir avatar_url nas entries/me
-- =========================================================================
create or replace function public.get_leaderboard(
  p_scope text,
  p_limit int,
  p_offset int
)
returns jsonb
language plpgsql
stable
security invoker
as $$
declare
  v_me uuid := auth.uid();
  v_entries jsonb;
  v_me_row jsonb;
  v_total int;
begin
  if p_scope not in ('global', 'friends') then
    raise exception 'Invalid scope: %', p_scope using errcode = '22023';
  end if;

  with friend_ids as (
    select case when requester_id = v_me then addressee_id else requester_id end as uid
    from public.friendships
    where status = 'accepted'
      and (requester_id = v_me or addressee_id = v_me)
  ),
  ranked as (
    select
      row_number() over (order by us.total_xp desc, p.username nulls last, us.user_id) as rank,
      us.user_id,
      p.username,
      p.name,
      p.avatar_url,
      public.compute_level(us.total_xp) as level,
      us.total_xp,
      (us.user_id = v_me) as is_me
    from public.user_stats us
    join public.profiles p on p.id = us.user_id
    where p_scope = 'global'
       or us.user_id = v_me
       or us.user_id in (select uid from friend_ids)
  )
  select
    coalesce(
      jsonb_agg(to_jsonb(r) order by r.rank)
        filter (where r.rank > p_offset and r.rank <= p_offset + p_limit),
      '[]'::jsonb
    ),
    (select count(*)::int from ranked),
    (select to_jsonb(r2) from ranked r2 where r2.is_me)
  into v_entries, v_total, v_me_row
  from ranked r;

  return jsonb_build_object(
    'entries', v_entries,
    'total_count', coalesce(v_total, 0),
    'me', v_me_row
  );
end;
$$;
