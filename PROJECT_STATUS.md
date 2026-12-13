# AHSecomX Project Status
Updated: 2026-12-13 (GitHub Pages static-export migration and Supabase review)

## Repository and hosting
- Next.js 16 App Router, TypeScript, Tailwind CSS v4, Supabase JS/SSR dependency.
- Public routes: Home, About, Services/details, Case Studies/details, Blog/details, FAQs, Contact, Team, Privacy and Terms.
- Admin CMS includes 19 workspace modules.
- The latest main branch includes `output: "export"`, `trailingSlash: true`, GitHub Pages basePath `/AHSecomX`, browser-side Supabase content reads and client-side Admin role verification.
- Server API route handlers for leads and sign-out were removed; Contact now inserts directly through the Supabase browser client under RLS.
- Blog and case-study detail pages are generated at build time from published Supabase rows. Publishing new entries requires a new Pages build.
- A dedicated `.github/workflows/deploy.yml` now builds `out/` and deploys it using GitHub Pages Actions. The first end-to-end deployment and live-site smoke test are not yet verified.
- CI uses Node.js 22, typecheck, lint and Next.js build. Latest static-export CI is running after the FAQ type fix; check Actions before claiming success.
- No package lockfile is present; workflows currently use `npm install`.

## Supabase baseline
- Project: ahsecomx's Project (ref: adimvnadzznwwfpeqmdf), ACTIVE_HEALTHY, PostgreSQL 17.
- Seven migrations are recorded, including FK indexes, consolidated RLS policies and optimized lead insert policy.
- RLS is enabled on application tables. Security Advisor / security issue checks are clear.
- Performance Advisor currently reports only nine unused-index INFO notices. These indexes were just added and have not yet seen representative production workload; do not drop them solely based on this early signal.
- Verified content counts: 4 team members, 13 services, 6 FAQs, 0 blog posts, 0 case studies, 0 testimonials and 0 leads.
- Leadership order and roles:
  1. Ali Raza — CEO & Founder
  2. Sadaqat Abbas — Managing Director
  3. Ali Hassan — Operations Manager
  4. Malik Atif — Technical Lead
- All four team records are published; all four image_url values are NULL.
- The `site-media` Storage bucket exists but currently contains no objects. Upload/update/delete policies are admin-role restricted.
- No Supabase Edge Functions are present.
- A browser-safe publishable key is used in the static deployment workflow. Never use a service-role or secret key in frontend code.

## Completed
- [x] Responsive public-site design system, brand colors, header/navigation, hero and page styling.
- [x] Public routes and Admin CMS foundation.
- [x] Supabase schema, RLS, seed services/FAQs/team profiles.
- [x] Nine FK indexes applied.
- [x] Consolidated permissive RLS policies and optimized lead insert policy.
- [x] Contact form moved from server API to validated browser-side Supabase insert with honeypot.
- [x] Public team, homepage proof, services, FAQs, blog and case-study listings moved to browser-side Supabase reads where appropriate.
- [x] Admin dashboard, table modules and Image Studio moved to browser-side auth/data access with an AdminGate role check.
- [x] Dynamic service/blog/case-study pages made statically enumerable for build-time generation.
- [x] Next.js static export configuration and dedicated GitHub Pages deployment workflow added.
- [x] Sitemap and README deployment documentation updated.
- [x] Contact email validation regex corrected.

## Remaining release checks
- [ ] Latest CI must pass typecheck, lint and static Next.js build after the final commits.
- [ ] Dedicated Pages workflow must pass its static build, upload and deploy jobs.
- [ ] Verify Pages project settings and confirm the new Actions deployment replaces the prior Jekyll deployment.
- [ ] Open the actual public URL and test all routes, CSS/assets, direct URL refresh and mobile layout.
- [ ] Test Admin login/logout, role denial for non-admin users, CRUD operations and Storage upload with a real authorized account.
- [ ] Test a real Contact enquiry and confirm it appears in Admin Leads.
- [ ] Upload the four original individual team portraits and official logo. The bucket is currently empty; do not use the composite showcase graphic as individual portraits.
- [ ] Add approved blog posts, case studies and testimonials when real content is available; current tables are empty. Re-run the Pages workflow after publishing content so static detail routes are generated.
- [ ] Verify the first trusted owner account and that public sign-up is disabled.
- [ ] Finish CMS search/filter/sort, pagination and module-specific validation.
- [ ] Review npm audit findings on future dependency updates; the latest recorded audit output had no vulnerabilities.
- [ ] Recheck index usage after representative database workload.

## GitHub Pages constraints
GitHub Pages only serves static files. The static conversion is now implemented in the repository, but it is not considered live until the new Pages workflow succeeds and the published URL passes smoke tests. The project remains limited to GitHub Pages and Supabase; no other hosting provider is part of the plan.
