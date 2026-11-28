-- Cloud parity with the local stack.
-- 1. New hosted projects no longer grant table privileges in `public` to the API roles by default
--    (local still does). Without these grants every PostgREST call fails with "permission denied",
--    even where an RLS policy allows it. RLS stays the real gate: every table has it enabled.
-- 2. pg_net (used by send_push_to_user) ships enabled locally but not on hosted projects.
-- Both statements are no-ops where they already hold (local).

create extension if not exists pg_net with schema extensions;

grant usage on schema public to anon, authenticated, service_role;

grant select, insert, update, delete on all tables in schema public to anon, authenticated, service_role;
grant usage, select on all sequences in schema public to anon, authenticated, service_role;
-- Functions are left alone: they keep Postgres' default EXECUTE to PUBLIC, and the explicit
-- revokes in earlier migrations (get_user_rank, register_push_token, send_push_to_user) must stay.

-- Tables and sequences created by later migrations get the same defaults.
alter default privileges in schema public grant select, insert, update, delete on tables to anon, authenticated, service_role;
alter default privileges in schema public grant usage, select on sequences to anon, authenticated, service_role;
