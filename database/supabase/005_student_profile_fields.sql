-- Add student profile fields: personal info, academic info, skills, picture and SIWES details.
-- All columns are optional so the signup trigger (handle_new_user) keeps working.
-- Safe to run more than once.

alter table public.student_profiles
  add column if not exists first_name text,
  add column if not exists middle_name text,
  add column if not exists last_name text,
  add column if not exists date_of_birth date,
  add column if not exists gender text,
  add column if not exists faculty text,
  add column if not exists matric_number text,
  add column if not exists skills text[] not null default '{}',
  add column if not exists avatar_url text,
  add column if not exists siwes_start_date date,
  add column if not exists siwes_duration_months integer;

create unique index if not exists student_profiles_matric_unique
  on public.student_profiles (institution, matric_number)
  where matric_number is not null;
