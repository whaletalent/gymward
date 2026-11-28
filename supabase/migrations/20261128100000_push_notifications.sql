-- Remote push (Expo Push API) for friend requests.
-- - push_tokens: one row per device token, owned by the user who registered it.
-- - Trigger on friendships: a new pending request notifies the addressee; an accepted one notifies the requester.
-- Delivery uses pg_net (async HTTP; it never blocks or fails the friendship write).

create table if not exists public.push_tokens (
  token       text primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  platform    text not null check (platform in ('android', 'ios')),
  updated_at  timestamptz not null default now()
);

create index if not exists push_tokens_user_id_idx on public.push_tokens (user_id);

alter table public.push_tokens enable row level security;

-- The owner manages their own tokens. A token that moves to another account (same phone, new login)
-- is taken over through the security-definer RPC below, not through these policies.
create policy push_tokens_owner on public.push_tokens
  for all to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

-- Register (or take over) this device's token for the current user.
create or replace function public.register_push_token(p_token text, p_platform text)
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
  insert into public.push_tokens (token, user_id, platform, updated_at)
  values (p_token, auth.uid(), p_platform, now())
  on conflict (token) do update
    set user_id = excluded.user_id, platform = excluded.platform, updated_at = now();
end;
$$;

revoke all on function public.register_push_token(text, text) from public, anon;
grant execute on function public.register_push_token(text, text) to authenticated;

-- Send one message to every device of a user. Internal: not callable by clients.
create or replace function public.send_push_to_user(p_user uuid, p_title text, p_body text, p_data jsonb)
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
           'title', p_title,
           'body', p_body,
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

revoke all on function public.send_push_to_user(uuid, text, text, jsonb) from public, anon, authenticated;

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
    select coalesce('@' || p.username, p.name, 'Alguém') into v_name from public.profiles p where p.id = new.requester_id;
    perform public.send_push_to_user(
      new.addressee_id,
      'Novo pedido de amizade',
      coalesce(v_name, 'Alguém') || ' quer treinar com você.',
      jsonb_build_object('type', 'friend_request', 'url', '/friends/requests')
    );
  elsif tg_op = 'UPDATE' and old.status = 'pending' and new.status = 'accepted' then
    select coalesce('@' || p.username, p.name, 'Alguém') into v_name from public.profiles p where p.id = new.addressee_id;
    perform public.send_push_to_user(
      new.requester_id,
      'Pedido aceito',
      coalesce(v_name, 'Alguém') || ' aceitou seu pedido de amizade.',
      jsonb_build_object('type', 'friend_accepted', 'url', '/user/' || new.addressee_id)
    );
  end if;
  return new;
exception when others then
  -- Push is best-effort: a delivery problem must never block the friendship change.
  return new;
end;
$$;

drop trigger if exists friendships_push on public.friendships;
create trigger friendships_push
  after insert or update of status on public.friendships
  for each row execute function public.notify_friendship_push();
