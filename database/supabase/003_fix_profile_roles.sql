-- Repair profile roles for auth users created before the role trigger was fixed.
-- The handle_new_user() trigger must read the server-controlled app_metadata role.
-- This script is safe to run more than once.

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

-- Fix existing organization accounts whose profile was created as STUDENT.
update public.profiles p
set role = 'ORGANIZATION'
from auth.users u
where p.id = u.id
  and p.role <> 'ORGANIZATION'
  and u.raw_app_meta_data->>'role' = 'ORGANIZATION';

-- Remove stray student stub rows for organization accounts.
delete from public.student_profiles sp
using public.profiles p
where sp.user_id = p.id
  and p.role = 'ORGANIZATION';
