# AHSecomX Project Status
Updated: 2026-12-13 (repository audit and foreign-key index remediation)

## Verified repository baseline
- Next.js 16 App Router, TypeScript, Tailwind CSS v4, Supabase JS/SSR.
- Existing public routes include Home, About, Services and service details, Case Studies and details, Blog and details, FAQs, Contact, Team, Privacy and Terms.
- Existing admin modules cover team, services, service features/FAQs, case studies/metrics, testimonials, leads/notes, blog posts/categories/tags, FAQs, website pages, media, site settings, roles and activity logs.
- Existing CI workflow checks typecheck, lint and Next.js production build. Latest recorded CI run on the audited main commit succeeded: https://github.com/ahsecomx/AHSecomX/actions/runs/49141054021
- No package lockfile was present in the repository tree at audit time.

## Connected Supabase baseline
- Existing project: ahsecomx's Project (ref: adimvnadzznwwfpeqmdf), ACTIVE_HEALTHY, PostgreSQL 17.
- Four recorded migrations currently exist in Supabase; the repository contains the matching initial schema and subsequent migration files.
- Public schema tables inspected; RLS is enabled on all listed application tables.
- Existing records preserved: 4 team members, 13 services, 6 FAQs.
- Leadership order and designations verified:
  1. Ali Raza — CEO & Founder
  2. Sadaqat Abbas — Managing Director
  3. Ali Hassan — Operations Manager
  4. Malik Atif — Technical Lead
- All four team records are published; all four image_url fields are NULL.
- site-media Storage bucket exists and is public for public image delivery; no objects were present in that bucket at audit time. Upload/update/delete policies require an admin role.
- No Supabase Edge Functions were present.
- Supabase performance review originally identified 9 unindexed foreign keys and 14 multiple-permissive-policy warnings. Added and applied the nine foreign-key indexes through migration `20261213223000_add_foreign_key_indexes.sql`; a follow-up linter scan no longer reports unindexed foreign keys. It now reports the new indexes as unused (expected immediately after creation, before representative workload) and still reports 14 multiple-permissive-policy warnings. Consolidating those policies requires a careful access-preserving migration.
- Admin Auth user bootstrap and public-signup configuration have not been independently verified.

## Completed in the existing project
- [x] Responsive public-site foundation and shared header/footer.
- [x] Existing public routes listed above.
- [x] Supabase schema and CMS data tables.
- [x] RLS-enabled public content and admin-role policies.
- [x] Seeded 13 services, 6 FAQs and four ordered leadership profiles.
- [x] Generic admin CRUD UI and team/media upload UI.
- [x] Contact form UI and existing server API route.
- [x] Metadata, sitemap and robots files.
- [x] Existing CI workflow passed on the audited main commit.

## Remaining — release blockers
- [ ] Convert server-rendered Next.js pages, dynamic routes, cookie-based Supabase SSR and API routes to a GitHub Pages-compatible static export and browser-side Supabase architecture. This is a cross-cutting change; do not set output: export until incompatible server-only features are removed or replaced.
- [ ] Add a dedicated GitHub Actions Pages workflow that builds and deploys the exported Next.js artifact. The currently observed Pages workflow is GitHub's Jekyll build/deploy workflow; its green status does not prove that the Next.js application was built or deployed.
- [ ] Add and verify project basePath/assetPrefix, static route generation and refresh/deep-link fallback for the repository Pages URL.
- [ ] Replace the contact API route with direct, validated Supabase submission protected by narrow RLS insert rules and abuse controls.
- [ ] Migrate admin authentication to a static-host-compatible browser session flow and verify every privileged table and Storage operation using RLS.
- [x] Add the nine missing foreign-key indexes and record/apply the migration.
- [ ] Consolidate 14 multiple-permissive RLS policies without changing public/admin access semantics.
- [ ] Verify the first trusted owner account and confirm public registration is disabled.
- [ ] Upload the original official logo and the four verified portrait files. Current Storage bucket is empty and all team image_url values are NULL.
- [ ] Confirm the image-to-person mapping from the original files before uploading; apply the requested background edit only to the confirmed Sadaqat Abbas original.
- [ ] Complete remaining CMS workflow details (search/filter/sort, publish controls, pagination and appropriate module-specific validation) and test all CRUD operations.
- [ ] Add/verify SEO, metadata and accessible image handling across all required pages.
- [ ] Run fresh npm install, typecheck, lint and build after implementation; verify mobile/desktop, forms, authentication, CRUD, Storage and RLS. CI for the latest index migration is still running.
- [ ] Verify the actual published Pages URL and browser behavior before claiming deployment success.
- [ ] Add verified contact details, testimonials and client case studies; do not invent business claims or results.

## Hosting constraint
GitHub Pages is static hosting and cannot execute Next.js server components, route handlers or cookie-backed server sessions. The existing application still contains these server-only features. The observed GitHub Pages workflow ran Jekyll successfully, not the Next.js app build. Therefore the site is NOT yet verified as a working GitHub Pages deployment. Do not claim it is live until the static conversion, dedicated Pages workflow and published-site smoke tests pass.

## Environment
- NEXT_PUBLIC_SITE_URL
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

Only the Supabase publishable key belongs in browser code. Never expose a service-role or secret key in NEXT_PUBLIC_ variables or commit secrets.
