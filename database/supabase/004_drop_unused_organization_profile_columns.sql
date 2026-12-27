alter table public.organization_profiles
  drop column if exists industry,
  drop column if exists contact_person,
  drop column if exists website,
  drop column if exists cac_number;
