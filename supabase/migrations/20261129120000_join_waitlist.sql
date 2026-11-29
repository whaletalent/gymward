-- maxxrep/supabase/migrations/20261129120000_join_waitlist.sql
--
-- The landing page is a static site with no server, so it cannot use the
-- service role. This RPC lets anon/authenticated clients add an email to the
-- waitlist. public.waitlist keeps NO client policies (no select/insert), so the
-- only write path for clients is this validated security-definer function.

create or replace function public.join_waitlist(p_email text, p_source text default 'landing')
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  v_email  text := lower(btrim(p_email));
  v_source text := left(coalesce(nullif(btrim(p_source), ''), 'landing'), 40);
begin
  if v_email is null
     or length(v_email) > 254
     or v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'invalid email' using errcode = '22023';
  end if;

  insert into public.waitlist (email, source)
  values (v_email, v_source)
  on conflict (email) do nothing;
end;
$$;

revoke all on function public.join_waitlist(text, text) from public;
grant execute on function public.join_waitlist(text, text) to anon, authenticated;
