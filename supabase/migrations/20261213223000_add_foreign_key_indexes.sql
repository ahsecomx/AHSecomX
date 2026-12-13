-- Cover foreign-key lookups and cascades flagged by the Supabase database linter.
-- These indexes do not change existing rows or access policies.
create index if not exists idx_activity_logs_actor_id on public.activity_logs(actor_id);
create index if not exists idx_blog_posts_author_id on public.blog_posts(author_id);
create index if not exists idx_blog_posts_category_id on public.blog_posts(category_id);
create index if not exists idx_case_study_metrics_case_study_id on public.case_study_metrics(case_study_id);
create index if not exists idx_lead_notes_author_id on public.lead_notes(author_id);
create index if not exists idx_lead_notes_lead_id on public.lead_notes(lead_id);
create index if not exists idx_media_assets_uploaded_by on public.media_assets(uploaded_by);
create index if not exists idx_service_faqs_service_id on public.service_faqs(service_id);
create index if not exists idx_service_features_service_id on public.service_features(service_id);
