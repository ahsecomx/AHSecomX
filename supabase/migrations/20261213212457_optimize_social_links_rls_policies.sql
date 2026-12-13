drop policy "Admins manage social links" on public.social_links;
drop policy "Public reads active social links" on public.social_links;

create policy "Read active social links or admin access"
on public.social_links for select to anon, authenticated
using (is_active = true or (select private.has_admin_role()));

create policy "Admins insert social links"
on public.social_links for insert to authenticated
with check ((select private.has_admin_role()));

create policy "Admins update social links"
on public.social_links for update to authenticated
using ((select private.has_admin_role()))
with check ((select private.has_admin_role()));

create policy "Admins delete social links"
on public.social_links for delete to authenticated
using ((select private.has_admin_role()));
