# AHSecomX
Where E-commerce Meets Excellence.

International e-commerce growth and marketplace management agency website.

## Stack
- Next.js 16 App Router + TypeScript
- Tailwind CSS v4
- Supabase PostgreSQL, Auth and Storage
- GitHub Actions for repository CI

## Local setup
1. Use Node.js 20.9 or newer.
2. Copy `.env.example` to `.env.local`.
3. Set `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`.
4. Run `npm install`, then `npm run dev`.
5. Open http://localhost:3000.

## Supabase
The connected project already contains the application schema and four migrations. Public-schema application tables have RLS enabled. Existing content includes 13 services, 6 FAQs and the four leadership profiles in the requested order. Preserve production records and review `PROJECT_STATUS.md` before applying schema or policy changes.

The `site-media` bucket exists and allows public reads for published assets; admin-only policies control uploads, updates and deletes. At the latest audit it contained no uploaded objects, and the leadership `image_url` fields were still null.

To bootstrap the first administrator, create a trusted user through Supabase Auth, then insert an `owner` role for that user's UUID into `public.user_roles` from the SQL editor. Verify public sign-up settings and the owner account before production. Never put a service-role or secret key in browser code.

## Leadership and assets
1. Ali Raza — CEO & Founder
2. Sadaqat Abbas — Managing Director
3. Ali Hassan — Operations Manager
4. Malik Atif — Technical Lead

Manage profile text, display order, publish state and portrait URLs in Admin → Team members. Confirm the original image-to-person mapping before uploading portraits. The official logo and original photographs still need to be uploaded; do not substitute invented brand artwork or guessed portraits.

## Checks
- `npm run typecheck`
- `npm run lint`
- `npm run build`

The latest recorded CI run on the audited main commit passed: https://github.com/ahsecomx/AHSecomX/actions/runs/49141054021. Re-run these checks after every implementation milestone.

## GitHub Pages deployment
The repository now contains a Next.js static-export configuration and a dedicated GitHub Actions Pages workflow. Public CMS content and Admin access use the browser Supabase client; contact enquiries are inserted directly into Supabase under RLS. Blog and case-study detail pages are generated at build time from published records, so publishing new records requires running the Pages deployment workflow again.

**Required one-time GitHub setup:** open repository Settings → Secrets and variables → Actions → New repository secret, then add:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

These are the Supabase project URL and publishable (browser-safe) key. Never add a service-role or secret key. The deploy workflow deliberately stops if either setting is missing. The expected project URL is `https://adimvnadzznwwfpeqmdf.supabase.co`.

The workflow builds `out/` and publishes it with GitHub Pages Actions at `https://ahsecomx.github.io/AHSecomX/`. The first deployment must be verified in Actions and on the live URL. No Vercel, Netlify, Firebase or other hosting provider is part of this project.

See [PROJECT_STATUS.md](./PROJECT_STATUS.md) for the verified database, security, deployment and asset checklist.
