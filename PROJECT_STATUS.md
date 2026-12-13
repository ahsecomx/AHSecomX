# AHSecomX Project Status
Updated: 2026-12-13

## Completed
- [x] Next.js 16 App Router + TypeScript + Tailwind foundation.
- [x] Responsive premium homepage with split hero, brand navy/blue/green palette, shared header/footer.
- [x] Public pages: About, Services, marketplace service details, Case Studies, Blog, FAQs, Contact, Privacy, Terms and Our Team.
- [x] Leadership section on homepage and dedicated /team page, with two profile cards per row on desktop and one per row on narrow mobile.
- [x] Supabase schema, RLS, published-content policies, owner-only role management and site-media bucket.
- [x] Supabase seeded with 13 core services, 6 FAQs and the four leadership profiles in requested order.
- [x] Team profiles are editable in Admin, including designation, biography, display order, publish state and portrait URL.
- [x] Admin image upload control for team portraits to the protected site-media bucket.
- [x] Contact lead form, SEO metadata, sitemap, robots and social metadata.
- [x] GitHub Actions CI: npm install, npm audit report, typecheck, lint and production build all passed for the latest design commit.

## Leadership records
1. Ali Raza — CEO & Founder
2. Sadaqat Abbas — Managing Director
3. Ali Hassan — Operations Manager
4. Malik Atif — Technical Lead

Neutral editable biographies are used. No unverified qualifications, achievements or client results have been invented.

## Remaining items — do not mark as complete
- [ ] Upload the four supplied portrait files and official logo into the repository or Supabase Storage, then attach the portrait URLs to the corresponding records. The database image_url values are currently null.
- [ ] Apply the requested corporate-office background edit to the specific original photo once the exact source image is confirmed for Sadaqat Abbas. Preserve the person's identity and natural appearance.
- [ ] Configure a real first administrator in Supabase Auth and assign the owner role.
- [ ] Add verified contact details, testimonials and client case studies.
- [ ] Configure a production URL and deployment.

## Hosting constraint
The current application uses Next.js server components, cookie-based Supabase SSR and API routes. GitHub Pages serves static files only; it cannot run this server-side Next.js application as currently built. Do not describe the site as live on GitHub Pages. A GitHub-only static deployment requires a deliberate conversion to static export/client-side Supabase flows and replacement of server API routes. No Vercel or other hosting provider has been configured.

## Environment
- NEXT_PUBLIC_SITE_URL
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

Never expose a Supabase secret/service-role key in browser code or commit secrets.
