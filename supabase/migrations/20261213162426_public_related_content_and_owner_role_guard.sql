create policy "Public reads features of published services" on public.service_features for select to anon,authenticated using(exists(select 1 from public.services s where s.id=service_id and s.is_published));
create policy "Public reads FAQs of published services" on public.service_faqs for select to anon,authenticated using(exists(select 1 from public.services s where s.id=service_id and s.is_published));
create policy "Public reads metrics of published case studies" on public.case_study_metrics for select to anon,authenticated using(exists(select 1 from public.case_studies c where c.id=case_study_id and c.is_published));
grant select on public.service_features,public.service_faqs,public.case_study_metrics to anon,authenticated;
create or replace function private.has_owner_role() returns boolean language sql stable security definer set search_path='' as $$ select exists(select 1 from public.user_roles r where r.user_id=(select auth.uid()) and r.role='owner'); $$;
revoke all on function private.has_owner_role() from public,anon; grant execute on function private.has_owner_role() to authenticated;
drop policy if exists "Admins manage private data" on public.user_roles;
create policy "Owners manage user roles" on public.user_roles for all to authenticated using((select private.has_owner_role())) with check((select private.has_owner_role()));