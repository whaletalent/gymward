-- =========================================================================
-- is_username_available: true se nenhum OUTRO profile usa o username
-- =========================================================================
create or replace function public.is_username_available(p_username text)
returns boolean
language sql
stable
security invoker
as $$
  select not exists (
    select 1 from public.profiles
    where lower(username) = lower(p_username)
      and (auth.uid() is null or id <> auth.uid())
  );
$$;

-- =========================================================================
-- get_leaderboard: ranking por total_xp desc, com paginação + posição do caller
-- p_scope: 'global' | 'friends'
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

  -- Nota: rankeamos o conjunto inteiro (sem push-down de LIMIT/OFFSET) de propósito —
  -- é necessário para retornar a posição global do caller (me.rank) e total_count
  -- corretamente. Aceitável na escala deste app (centenas de usuários).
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
