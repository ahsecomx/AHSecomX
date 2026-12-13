-- Move the privileged owner-claim transaction behind a JWT-verified Edge Function.
create or replace function public.claim_owner_with_token(target_user_id uuid, setup_token text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
begin
  if target_user_id is null or not exists (select 1 from auth.users where id = target_user_id) then
    raise exception 'The signed-in account could not be verified.';
  end if;

  if exists (select 1 from public.user_roles where role = 'owner') then
    raise exception 'An owner account has already been configured.';
  end if;

  update private.owner_setup_tokens
     set used_at = now()
   where token_hash = encode(extensions.digest(setup_token, 'sha256'), 'hex')
     and used_at is null
     and expires_at > now();

  if not found then
    raise exception 'The setup key is invalid, expired, or already used.';
  end if;

  insert into public.user_roles (user_id, role)
  values (target_user_id, 'owner')
  on conflict (user_id, role) do nothing;

  return jsonb_build_object('success', true, 'role', 'owner');
end;
$$;

revoke all on function public.claim_owner_with_token(uuid, text) from public, anon, authenticated;
grant execute on function public.claim_owner_with_token(uuid, text) to service_role;
drop function if exists public.claim_initial_owner(text);
