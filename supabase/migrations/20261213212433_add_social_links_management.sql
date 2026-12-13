create table public.social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null unique check (platform ~ '^[a-z0-9][a-z0-9-]*$'),
  label text not null check (length(btrim(label)) between 1 and 60),
  url text check (url is null or url ~* '^https://[^[:space:]]+$'),
  is_active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.social_links enable row level security;
grant select on public.social_links to anon, authenticated;
grant insert, update, delete on public.social_links to authenticated;
grant all on public.social_links to service_role;

create policy "Public reads active social links"
on public.social_links for select to anon, authenticated
using (is_active = true);

create policy "Admins manage social links"
on public.social_links for all to authenticated
using ((select private.has_admin_role()))
with check ((select private.has_admin_role()));

insert into public.social_links (platform, label, url, is_active, display_order)
values
  ('tiktok', 'TikTok', null, true, 10),
  ('instagram', 'Instagram', null, true, 20),
  ('youtube', 'YouTube', null, true, 30),
  ('linkedin', 'LinkedIn', null, true, 40),
  ('x', 'X', null, true, 50)
on conflict (platform) do nothing;
