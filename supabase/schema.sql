-- Run this script in Supabase Dashboard > SQL Editor.
-- Each row is owned by the signed-in user. RLS prevents other users from reading it.

create table if not exists public.life_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('goal', 'task', 'project', 'note', 'transaction')),
  title text not null,
  details text not null default '',
  status text not null default 'active',
  amount numeric,
  entry_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.life_entries enable row level security;

drop policy if exists "Users can view their own entries" on public.life_entries;
create policy "Users can view their own entries"
on public.life_entries for select
using (auth.uid() = user_id);

drop policy if exists "Users can create their own entries" on public.life_entries;
create policy "Users can create their own entries"
on public.life_entries for insert
with check (auth.uid() = user_id);

drop policy if exists "Users can update their own entries" on public.life_entries;
create policy "Users can update their own entries"
on public.life_entries for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own entries" on public.life_entries;
create policy "Users can delete their own entries"
on public.life_entries for delete
using (auth.uid() = user_id);

create index if not exists life_entries_user_kind_idx
on public.life_entries(user_id, kind);
