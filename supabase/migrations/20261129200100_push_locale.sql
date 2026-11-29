-- Friend-request pushes in the language of each device.
-- - push_tokens.locale: the app language ('en' | 'pt-BR') saved with the token. The app sends it on
--   registration and again whenever the user switches language. Existing tokens were all registered
--   by the Portuguese-only app, so they start as 'pt-BR'.
-- - register_push_token gains p_locale (optional: an older app calling it with two arguments keeps
--   working and keeps the token's current locale).
-- - send_localized_push picks each token's text from {"en": {title, body}, "pt-BR": {title, body}}.

alter table public.push_tokens
  add column if not exists locale text not null default 'pt-BR'
    check (locale in ('en', 'pt-BR'));

drop function if exists public.register_push_token(text, text);

create or replace function public.register_push_token(p_token text, p_platform text, p_locale text default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;
  if p_token is null or p_token !~ '^Expo(nent)?PushToken\[.+\]$' then
    raise exception 'invalid push token';
  end if;
  if p_locale is not null and p_locale not in ('en', 'pt-BR') then
    raise exception 'invalid locale';
  end if;
  insert into public.push_tokens (token, user_id, platform, locale, updated_at)
  values (p_token, auth.uid(), p_platform, coalesce(p_locale, 'pt-BR'), now())
  on conflict (token) do update
    set user_id = excluded.user_id,
        platform = excluded.platform,
        locale = coalesce(p_locale, public.push_tokens.locale),
        updated_at = now();
end;
$$;

revoke all on function public.register_push_token(text, text, text) from public, anon;
grant execute on function public.register_push_token(text, text, text) to authenticated;

-- Send one message to every device of a user, each in its own language (English when missing).
-- Internal: not callable by clients.
create or replace function public.send_localized_push(p_user uuid, p_texts jsonb, p_data jsonb)
returns void
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  v_messages jsonb;
begin
  select jsonb_agg(jsonb_build_object(
           'to', t.token,
           'title', coalesce(p_texts -> t.locale, p_texts -> 'en') ->> 'title',
           'body', coalesce(p_texts -> t.locale, p_texts -> 'en') ->> 'body',
           'data', p_data,
           'sound', 'default',
           'channelId', 'social'))
    into v_messages
    from public.push_tokens t
   where t.user_id = p_user;

  if v_messages is null then
    return;
  end if;

  perform net.http_post(
    url := 'https://exp.host/--/api/v2/push/send',
    body := v_messages,
    headers := '{"Content-Type": "application/json", "Accept": "application/json"}'::jsonb
  );
end;
$$;

revoke all on function public.send_localized_push(uuid, jsonb, jsonb) from public, anon, authenticated;

create or replace function public.notify_friendship_push()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text;
begin
  if tg_op = 'INSERT' and new.status = 'pending' then
    select coalesce('@' || p.username, p.name) into v_name from public.profiles p where p.id = new.requester_id;
    perform public.send_localized_push(
      new.addressee_id,
      jsonb_build_object(
        'pt-BR', jsonb_build_object(
          'title', 'Novo pedido de amizade',
          'body', coalesce(v_name, 'Alguém') || ' quer treinar com você.'),
        'en', jsonb_build_object(
          'title', 'New friend request',
          'body', coalesce(v_name, 'Someone') || ' wants to train with you.')),
      jsonb_build_object('type', 'friend_request', 'url', '/friends/requests')
    );
  elsif tg_op = 'UPDATE' and old.status = 'pending' and new.status = 'accepted' then
    select coalesce('@' || p.username, p.name) into v_name from public.profiles p where p.id = new.addressee_id;
    perform public.send_localized_push(
      new.requester_id,
      jsonb_build_object(
        'pt-BR', jsonb_build_object(
          'title', 'Pedido aceito',
          'body', coalesce(v_name, 'Alguém') || ' aceitou seu pedido de amizade.'),
        'en', jsonb_build_object(
          'title', 'Request accepted',
          'body', coalesce(v_name, 'Someone') || ' accepted your friend request.')),
      jsonb_build_object('type', 'friend_accepted', 'url', '/user/' || new.addressee_id)
    );
  end if;
  return new;
exception when others then
  -- Push is best-effort: a delivery problem must never block the friendship change.
  return new;
end;
$$;
