-- Secure one-time bootstrap for the first AHSecomX owner.
create table if not exists private.owner_setup_tokens (
  token_hash text primary key check (length(token_hash) = 64),
  expires_at timestamptz not null,
  used_at timestamptz
);
revoke all on table private.owner_setup_tokens from public, anon, authenticated;

create or replace function public.claim_initial_owner(setup_token text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller_id uuid := auth.uid();
begin
  if caller_id is null then
    raise exception 'Please sign in before claiming the owner account.';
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
  values (caller_id, 'owner')
  on conflict (user_id, role) do nothing;

  return jsonb_build_object('success', true, 'role', 'owner');
end;
$$;

revoke all on function public.claim_initial_owner(text) from public, anon, authenticated;
grant execute on function public.claim_initial_owner(text) to authenticated;

-- The token hash is unique to the first owner setup and expires after seven days.
insert into private.owner_setup_tokens (token_hash, expires_at)
values ('ad5227a772fad3a4d9bfce21a3a4878013d23c212849f405957c4e21affbc031', now() + interval '7 days');
