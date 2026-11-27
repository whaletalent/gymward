-- get_user_rank: posição de um usuário no ranking global.
-- Mesma população e ordenação do escopo 'global' de get_leaderboard
-- (user_stats ⋈ profiles, order by total_xp desc, username nulls last, user_id).
-- Retorna null quando o usuário não tem linha em user_stats.
create or replace function public.get_user_rank(p_user uuid)
returns int
language sql
stable
security invoker
set search_path = public
as $$
  with ranked as (
    select
      row_number() over (order by us.total_xp desc, p.username nulls last, us.user_id) as rank,
      us.user_id
    from public.user_stats us
    join public.profiles p on p.id = us.user_id
  )
  select rank::int from ranked where user_id = p_user;
$$;

revoke all on function public.get_user_rank(uuid) from public, anon;
grant execute on function public.get_user_rank(uuid) to authenticated;
