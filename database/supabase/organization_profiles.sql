create table public.organization_profiles (
  user_id uuid not null,
  organization_name text not null,
  industry text null,
  contact_person text null,
  phone_number text null,
  location text null,
  address text null,
  website text null,
  cac_number text null,
  is_verified boolean not null default false,
  profile_completed boolean not null default false,
  created_at timestamp with time zone not null default now(),
  updated_at timestamp with time zone not null default now(),
  constraint organization_profiles_pkey primary key (user_id),
  constraint organization_profiles_user_id_fkey foreign key (user_id) references profiles (id) on delete cascade
);

create trigger trg_organization_profiles_updated_at
before update on organization_profiles
for each row
execute function set_updated_at();

alter table public.organization_profiles enable row level security;

create policy "Organizations can view own organization profile"
on public.organization_profiles for select to authenticated
using (auth.uid() = user_id);

create policy "Organizations can update own organization profile"
on public.organization_profiles for update to authenticated
using (auth.uid() = user_id)
with check (auth.uid() = user_id);
