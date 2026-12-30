-- Add organization profile fields, programmes and gallery images.
-- Extends organization_profiles after 004 removed several columns.
-- Safe to run more than once.

alter table public.organization_profiles
  add column if not exists description text,
  add column if not exists business_type text,
  add column if not exists contact_email text,
  add column if not exists website text,
  add column if not exists logo_url text,
  add column if not exists show_contact_info boolean not null default true,
  add column if not exists accepted_courses text[] not null default '{}',
  add column if not exists application_requirements text,
  add column if not exists required_skills text[] not null default '{}',
  add column if not exists required_documents text[] not null default '{}',
  add column if not exists has_training_fees boolean not null default false,
  add column if not exists training_fee_amount numeric(12,2),
  add column if not exists training_fee_description text;

create index if not exists organization_profiles_accepted_courses_idx
  on public.organization_profiles using gin (accepted_courses);

create table if not exists public.organization_programmes (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null
    references public.organization_profiles (user_id) on delete cascade,
  title text not null,
  description text,
  practical_experience text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.organization_gallery_images (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null
    references public.organization_profiles (user_id) on delete cascade,
  image_url text not null,
  caption text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists organization_programmes_org_idx
  on public.organization_programmes (organization_id);
create index if not exists organization_gallery_images_org_idx
  on public.organization_gallery_images (organization_id);

create or replace trigger trg_organization_programmes_updated_at
before update on public.organization_programmes
for each row execute function set_updated_at();

alter table public.organization_programmes enable row level security;
alter table public.organization_gallery_images enable row level security;

drop policy if exists "Authenticated users can view programmes" on public.organization_programmes;
create policy "Authenticated users can view programmes"
on public.organization_programmes for select to authenticated
using (true);

drop policy if exists "Organizations manage own programmes" on public.organization_programmes;
create policy "Organizations manage own programmes"
on public.organization_programmes for all to authenticated
using (auth.uid() = organization_id)
with check (auth.uid() = organization_id);

drop policy if exists "Authenticated users can view gallery images" on public.organization_gallery_images;
create policy "Authenticated users can view gallery images"
on public.organization_gallery_images for select to authenticated
using (true);

drop policy if exists "Organizations manage own gallery images" on public.organization_gallery_images;
create policy "Organizations manage own gallery images"
on public.organization_gallery_images for all to authenticated
using (auth.uid() = organization_id)
with check (auth.uid() = organization_id);
