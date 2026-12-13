-- Consolidate overlapping permissive RLS policies without changing who can read or manage records.
begin;

drop policy if exists "Admins manage content" on public.blog_posts;
drop policy if exists "Public reads published posts" on public.blog_posts;
create policy "Read published posts or admin access" on public.blog_posts for select to anon, authenticated using ((status = 'published' and published_at is not null and published_at <= now()) or (select private.has_admin_role()));
create policy "Admins insert blog posts" on public.blog_posts for insert to authenticated with check ((select private.has_admin_role()));
create policy "Admins update blog posts" on public.blog_posts for update to authenticated using ((select private.has_admin_role())) with check ((select private.has_admin_role()));
create policy "Admins delete blog posts" on public.blog_posts for delete to authenticated using ((select private.has_admin_role()));

drop policy if exists "Admins manage content" on public.case_studies;
drop policy if exists "Public reads published rows" on public.case_studies;
create policy "Read published case studies or admin access" on public.case_studies for select to anon, authenticated using (is_published or (select private.has_admin_role()));
create policy "Admins insert case studies" on public.case_studies for insert to authenticated with check ((select private.has_admin_role()));
create policy "Admins update case studies" on public.case_studies for update to authenticated using ((select private.has_admin_role())) with check ((select private.has_admin_role()));
create policy "Admins delete case studies" on public.case_studies for delete to authenticated using ((select private.has_admin_role()));

drop policy if exists "Admins manage private data" on public.case_study_metrics;
drop policy if exists "Public reads metrics of published case studies" on public.case_study_metrics;
create policy "Read public case metrics or admin access" on public.case_study_metrics for select to anon, authenticated using (exists (select 1 from public.case_studies c where c.id = case_study_metrics.case_study_id and c.is_published) or (select private.has_admin_role()));
create policy "Admins insert case metrics" on public.case_study_metrics for insert to authenticated with check ((select private.has_admin_role()));
create policy "Admins update case metrics" on public.case_study_metrics for update to authenticated using ((select private.has_admin_role())) with check ((select private.has_admin_role()));
create policy "Admins delete case metrics" on public.case_study_metrics for delete to authenticated using ((select private.has_admin_role()));

drop policy if exists "Admins manage content" on public.faqs;
drop policy if exists "Public reads published rows" on public.faqs;
create policy "Read published FAQs or admin access" on public.faqs for select to anon, authenticated using (is_published or (select private.has_admin_role()));
create policy "Admins insert FAQs" on public.faqs for insert to authenticated with check ((select private.has_admin_role()));
create policy "Admins update FAQs" on public.faqs for update to authenticated using ((select private.has_admin_role())) with check ((select private.has_admin_role()));
create policy "Admins delete FAQs" on public.faqs for delete to authenticated using ((select private.has_admin_role()));

drop policy if exists "Admins manage private data" on public.leads;
drop policy if exists "Authenticated users can submit leads" on public.leads;
create policy "Admins read leads" on public.leads for select to authenticated using ((select private.has_admin_role()));
create policy "Submit new leads or admin insert" on public.leads for insert to anon, authenticated with check (status = 'New' or ((select auth.uid()) is not null and (select private.has_admin_role())));
create policy "Admins update leads" on public.leads for update to authenticated using ((select private.has_admin_role())) with check ((select private.has_admin_role()));
create policy "Admins delete leads" on public.leads for delete to authenticated using ((select private.has_admin_role()));

drop policy if exists "Admins manage private data" on public.profiles;
drop policy if exists "Users read own profile" on public.profiles;
drop policy if exists "Users update own profile" on public.profiles;
create policy "Users read own or admin reads profiles" on public.profiles for select to authenticated using (id = (select auth.uid()) or (select private.has_admin_role()));
create policy "Users update own or admin updates profiles" on public.profiles for update to authenticated using (id = (select auth.uid()) or (select private.has_admin_role())) with check (id = (select auth.uid()) or (select private.has_admin_role()));
create policy "Admins insert profiles" on public.profiles for insert to authenticated with check ((select private.has_admin_role()));
create policy "Admins delete profiles" on public.profiles for delete to authenticated using ((select private.has_admin_role()));

drop policy if exists "Admins manage private data" on public.service_faqs;
drop policy if exists "Public reads FAQs of published services" on public.service_faqs;
create policy "Read service FAQs or admin access" on public.service_faqs for select to anon, authenticated using (exists (select 1 from public.services s where s.id = service_faqs.service_id and s.is_published) or (select private.has_admin_role()));
create policy "Admins insert service FAQs" on public.service_faqs for insert to authenticated with check ((select private.has_admin_role()));
create policy "Admins update service FAQs" on public.service_faqs for update to authenticated using ((select private.has_admin_role())) with check ((select private.has_admin_role()));
create policy "Admins delete service FAQs" on public.service_faqs for delete to authenticated using ((select private.has_admin_role()));

drop policy if exists "Admins manage private data" on public.service_features;
drop policy if exists "Public reads features of published services" on public.service_features;
create policy "Read service features or admin access" on public.service_features for select to anon, authenticated using (exists (select 1 from public.services s where s.id = service_features.service_id and s.is_published) or (select private.has_admin_role()));
create policy "Admins insert service features" on public.service_features for insert to authenticated with check ((select private.has_admin_role()));
create policy "Admins update service features" on public.service_features for update to authenticated using ((select private.has_admin_role())) with check ((select private.has_admin_role()));
create policy "Admins delete service features" on public.service_features for delete to authenticated using ((select private.has_admin_role()));

drop policy if exists "Admins manage content" on public.services;
drop policy if exists "Public reads published rows" on public.services;
create policy "Read published services or admin access" on public.services for select to anon, authenticated using (is_published or (select private.has_admin_role()));
create policy "Admins insert services" on public.services for insert to authenticated with check ((select private.has_admin_role()));
create policy "Admins update services" on public.services for update to authenticated using ((select private.has_admin_role())) with check ((select private.has_admin_role()));
create policy "Admins delete services" on public.services for delete to authenticated using ((select private.has_admin_role()));

drop policy if exists "Admins manage content" on public.team_members;
drop policy if exists "Public reads published rows" on public.team_members;
create policy "Read published team or admin access" on public.team_members for select to anon, authenticated using (is_published or (select private.has_admin_role()));
create policy "Admins insert team members" on public.team_members for insert to authenticated with check ((select private.has_admin_role()));
create policy "Admins update team members" on public.team_members for update to authenticated using ((select private.has_admin_role())) with check ((select private.has_admin_role()));
create policy "Admins delete team members" on public.team_members for delete to authenticated using ((select private.has_admin_role()));

drop policy if exists "Admins manage content" on public.testimonials;
drop policy if exists "Public reads published rows" on public.testimonials;
create policy "Read published testimonials or admin access" on public.testimonials for select to anon, authenticated using (is_published or (select private.has_admin_role()));
create policy "Admins insert testimonials" on public.testimonials for insert to authenticated with check ((select private.has_admin_role()));
create policy "Admins update testimonials" on public.testimonials for update to authenticated using ((select private.has_admin_role())) with check ((select private.has_admin_role()));
create policy "Admins delete testimonials" on public.testimonials for delete to authenticated using ((select private.has_admin_role()));

drop policy if exists "Owners manage user roles" on public.user_roles;
drop policy if exists "Users read own roles" on public.user_roles;
create policy "Read own roles or owner access" on public.user_roles for select to authenticated using (user_id = (select auth.uid()) or (select private.has_owner_role()));
create policy "Owners insert user roles" on public.user_roles for insert to authenticated with check ((select private.has_owner_role()));
create policy "Owners update user roles" on public.user_roles for update to authenticated using ((select private.has_owner_role())) with check ((select private.has_owner_role()));
create policy "Owners delete user roles" on public.user_roles for delete to authenticated using ((select private.has_owner_role()));

drop policy if exists "Admins manage content" on public.website_pages;
drop policy if exists "Public reads published pages" on public.website_pages;
create policy "Read published pages or admin access" on public.website_pages for select to anon, authenticated using (is_published or (select private.has_admin_role()));
create policy "Admins insert website pages" on public.website_pages for insert to authenticated with check ((select private.has_admin_role()));
create policy "Admins update website pages" on public.website_pages for update to authenticated using ((select private.has_admin_role())) with check ((select private.has_admin_role()));
create policy "Admins delete website pages" on public.website_pages for delete to authenticated using ((select private.has_admin_role()));
