-- Run once in the Supabase SQL editor for this project.
create table if not exists public.tracker_states (
 user_id uuid primary key references auth.users(id) on delete cascade,
 data jsonb not null check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 10485760),
 revision integer not null default 1 check (revision > 0),
 updated_at timestamptz not null default now()
);
alter table public.tracker_states enable row level security;
revoke all on public.tracker_states from anon, authenticated;
grant select, insert, update on public.tracker_states to authenticated;
drop policy if exists tracker_select_own on public.tracker_states;
create policy tracker_select_own on public.tracker_states for select to authenticated using ((select auth.uid())=user_id);
drop policy if exists tracker_insert_own on public.tracker_states;
create policy tracker_insert_own on public.tracker_states for insert to authenticated with check ((select auth.uid())=user_id);
drop policy if exists tracker_update_own on public.tracker_states;
create policy tracker_update_own on public.tracker_states for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
