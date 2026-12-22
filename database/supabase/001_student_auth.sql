-- Slice 1: Student Auth & Profiles schema for Supabase PostgreSQL

-- 1. Profiles table linked 1:1 with auth.users
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text unique not null,
  role text not null check (role in ('STUDENT', 'ORGANIZATION', 'ADMIN')) default 'STUDENT',
  auth_provider text not null check (auth_provider in ('email', 'google')) default 'email',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Student profiles table linked 1:1 with public.profiles
create table if not exists public.student_profiles (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  full_name text not null,
  phone_number text,
  institution text,
  department text,
  academic_level text,
  area_of_study text,
  preferred_location text,
  areas_of_interest text[] not null default '{}',
  profile_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Shared updated_at trigger function
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row
  execute function public.set_updated_at();

drop trigger if exists trg_student_profiles_updated_at on public.student_profiles;
create trigger trg_student_profiles_updated_at
  before update on public.student_profiles
  for each row
  execute function public.set_updated_at();

-- 4. Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.student_profiles enable row level security;

-- Authenticated users can read only their own profile (no client-side UPDATE on profiles to protect role)
drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles
  for select
  to authenticated
  using (auth.uid() = id);

-- Authenticated students can read only their own student_profile
drop policy if exists "Students can view own student profile" on public.student_profiles;
create policy "Students can view own student profile"
  on public.student_profiles
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Authenticated students can update only their own student_profile
drop policy if exists "Students can update own student profile" on public.student_profiles;
create policy "Students can update own student profile"
  on public.student_profiles
  for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- 5. Trigger on auth.users to provision public.profiles and stub public.student_profiles
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  assigned_role text;
  provider_name text;
  resolved_name text;
begin
  -- Never trust raw_user_meta_data->>'role'. Only allow server-controlled raw_app_meta_data.
  assigned_role := coalesce(
    case
      when (new.raw_app_meta_data->>'role') in ('STUDENT', 'ORGANIZATION', 'ADMIN')
        then new.raw_app_meta_data->>'role'
      else null
    end,
    'STUDENT'
  );

  provider_name := case
    when (new.raw_app_meta_data->>'provider') = 'google' then 'google'
    else 'email'
  end;

  insert into public.profiles (id, email, role, auth_provider)
  values (new.id, coalesce(new.email, ''), assigned_role, provider_name)
  on conflict (id) do nothing;

  if assigned_role = 'STUDENT' then
    resolved_name := coalesce(
      nullif(trim(new.raw_user_meta_data->>'full_name'), ''),
      nullif(trim(new.raw_user_meta_data->>'name'), ''),
      ''
    );

    insert into public.student_profiles (user_id, full_name, profile_completed)
    values (new.id, resolved_name, false)
    on conflict (user_id) do nothing;
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function public.handle_new_user();





grant usage on schema public to authenticated, service_role;

grant select, insert, update, delete on table public.profiles to service_role;
grant select, insert, update, delete on table public.student_profiles to service_role;

grant select on table public.profiles to authenticated;
grant select, update on table public.student_profiles to authenticated;