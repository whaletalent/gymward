-- =========================================================================
-- handle_new_user: além de name, grava username (opcional) vindo do
-- raw_user_meta_data do signup. Mantém a criação de profiles + user_stats.
-- Username é validado/checado no cliente; a unicidade é garantida pelo
-- índice único profiles_username_lower_idx (falha do insert => signup falha).
-- =========================================================================
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, name, username)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    nullif(lower(new.raw_user_meta_data->>'username'), '')
  );

  insert into public.user_stats (user_id) values (new.id);

  return new;
end;
$$;

-- =========================================================================
-- is_username_available: SECURITY DEFINER para funcionar também durante o
-- cadastro (caller ainda anônimo). Sem isso, a RLS "to authenticated"
-- esconderia profiles do anon e a checagem sempre retornaria "disponível".
-- =========================================================================
create or replace function public.is_username_available(p_username text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select not exists (
    select 1 from public.profiles
    where lower(username) = lower(p_username)
      and (auth.uid() is null or id <> auth.uid())
  );
$$;
