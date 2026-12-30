-- Oxylab Supabase schema (web + app)
-- Run in Supabase SQL Editor

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'student' check (role in ('student','admin')),
  last_name1 text not null default '',
  last_name2 text not null default '',
  first_name text not null default '',
  full_name text not null,
  grade_group text not null default '',
  email text not null,
  username text unique,
  created_at timestamptz default now(),
  last_seen timestamptz default now()
);

create table if not exists public.progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  xp int not null default 0,
  streak int not null default 0,
  daily_xp int not null default 0,
  daily_date date,
  goal int not null default 50,
  track text not null default 'js',
  lesson_index int not null default 0,
  completed jsonb not null default '{}'::jsonb,
  activity jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

alter table public.profiles add column if not exists username text unique;

alter table public.profiles enable row level security;
alter table public.progress enable row level security;

-- Students: own row (admin can read all)
drop policy if exists "profiles read own" on public.profiles;
create policy "profiles read own" on public.profiles for select using (auth.uid() = id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role='admin'));
drop policy if exists "profiles insert own" on public.profiles;
create policy "profiles insert own" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "profiles update own" on public.profiles;
create policy "profiles update own" on public.profiles for update using (auth.uid() = id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role='admin'));

drop policy if exists "progress read own" on public.progress;
create policy "progress read own" on public.progress for select using (auth.uid() = user_id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role='admin'));
drop policy if exists "progress insert own" on public.progress;
create policy "progress insert own" on public.progress for insert with check (auth.uid() = user_id);
drop policy if exists "progress update own" on public.progress;
create policy "progress update own" on public.progress for update using (auth.uid() = user_id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role='admin'));

-- Allow anonymous lookup of email by username (for login)
create or replace function public.get_email_by_username(uname text)
returns text
language sql
security definer
as 
  select email from public.profiles where lower(username) = lower(uname) limit 1;
;
grant execute on function public.get_email_by_username(text) to anon, authenticated;

-- Auto-create profile/progress on signup
create or replace function public.handle_new_user()
returns trigger as 
begin
  insert into public.profiles (id, full_name, email, username)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''), coalesce(new.email,''), coalesce(new.raw_user_meta_data->>'username',''))
  on conflict (id) do nothing;
  insert into public.progress (user_id) values (new.id) on conflict (user_id) do nothing;
  return new;
end;
 language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users for each row execute procedure public.handle_new_user();
