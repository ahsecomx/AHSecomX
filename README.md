# AHSecomX
Professional e-commerce growth and marketplace management agency website.

## Stack
- Next.js 16 App Router + TypeScript
- Tailwind CSS v4
- Supabase PostgreSQL, Auth and Storage

## Local setup
1. Use Node.js 20.9 or newer.
2. Copy .env.example to .env.local.
3. Set NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.
4. Run npm install, then npm run dev.
5. Open http://localhost:3000.

## Supabase
Migrations in supabase/migrations match the connected project's migration history. RLS is enabled. Public registration is disabled. To bootstrap the first administrator, create a trusted user through Supabase Auth, then insert an owner role for that user's UUID into public.user_roles from the SQL editor.

## Leadership
The public Our Team section reads published profiles from public.team_members. Manage names, designations, bios, order, publish state and portrait URLs from Admin → Team members. Team portrait uploads use the protected site-media bucket. The four leadership records are seeded in the requested order; image_url remains null until each original photo is uploaded. The official fifth-image logo is also still awaiting upload.

## Deployment note
This app currently relies on Next.js server components, cookie-based Supabase SSR and API routes. GitHub Pages does not execute server-side Next.js code. A GitHub Pages-only release therefore requires a separate static-export/client-side architecture conversion; this repository is not currently live as a GitHub Pages website. No Vercel or other hosting provider has been configured.

## Security
Never expose a Supabase secret/service-role key in browser code. Keep lead and admin data protected by RLS. Review policies and admin CRUD validation before production.

See PROJECT_STATUS.md for current progress and remaining release requirements.
