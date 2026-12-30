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

alter table public.profiles enable row level security;
alter table public.progress enable row level security;

-- Students: own row
create policy "profiles read own" on public.profiles for select using (auth.uid() = id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role='admin'));
create policy "profiles insert own" on public.profiles for insert with check (auth.uid() = id);
create policy "profiles update own" on public.profiles for update using (auth.uid() = id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role='admin'));

create policy "progress read own" on public.progress for select using (auth.uid() = user_id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role='admin'));
create policy "progress insert own" on public.progress for insert with check (auth.uid() = user_id);
create policy "progress update own" on public.progress for update using (auth.uid() = user_id or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role='admin'));

-- Auto-create profile/progress on signup (optional trigger)
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''), coalesce(new.email,''))
  on conflict (id) do nothing;
  insert into public.progress (user_id) values (new.id) on conflict (user_id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users for each row execute procedure public.handle_new_user();
