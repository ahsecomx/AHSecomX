drop policy "Read active social links or admin access" on public.social_links;

create policy "Public reads active social links"
on public.social_links
for select
to anon
using (is_active = true);

create policy "Authenticated reads social links"
on public.social_links
for select
to authenticated
using (
  is_active = true
  or (select private.has_admin_role())
);
