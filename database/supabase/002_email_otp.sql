-- Slice 2: Email OTP verification codes (used by Brevo OTP flow)

create table if not exists public.email_otps (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  email text not null,
  purpose text not null check (purpose in ('EMAIL_VERIFICATION', 'PASSWORD_RESET')),
  code_hash text not null,
  attempts integer not null default 0,
  expires_at timestamptz not null,
  consumed_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists email_otps_email_purpose_created_idx
  on public.email_otps (email, purpose, created_at desc);

-- Only the backend service role can read or write OTP rows.
alter table public.email_otps enable row level security;

grant select, insert, update, delete on table public.email_otps to service_role;

-- Ensure the service role can persist organization profiles and authenticated
-- organizations can read and update only their own row (RLS policies already exist).
grant select, insert, update, delete on table public.organization_profiles to service_role;
grant select, update on table public.organization_profiles to authenticated;
