-- Run this once in Supabase: SQL Editor > New query > paste > Run

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null check (role in ('buyer', 'supplier')),
  full_name text not null default '',
  mobile text not null default '',
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Logged-in users can read and edit only their own row, and can never change the role
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
grant update (full_name, mobile) on public.profiles to authenticated;

drop policy if exists "read own profile" on public.profiles;
create policy "read own profile" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

drop policy if exists "edit own profile" on public.profiles;
create policy "edit own profile" on public.profiles
  for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Creates the profile when someone signs up
create or replace function public.create_profile()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, role, full_name, mobile)
  values (
    new.id,
    case when new.raw_user_meta_data ->> 'role' = 'supplier' then 'supplier' else 'buyer' end,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'mobile', '')
  );
  return new;
end;
$$;

drop trigger if exists on_signup_create_profile on auth.users;
create trigger on_signup_create_profile
  after insert on auth.users
  for each row execute function public.create_profile();
