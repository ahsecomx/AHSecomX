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
Migrations in supabase/migrations match the connected project's migration history. RLS is enabled. Public registration is intentionally disabled. To bootstrap the first administrator, create a trusted user through Supabase Auth, then insert an owner role for that user's UUID into public.user_roles from the SQL editor.

## Security
Never expose a Supabase secret/service-role key in browser code. Keep lead and admin data protected by RLS. Review policies and admin CRUD validation before production.

The public Leadership section is managed from Admin → Team members. Upload profile images in Admin → Image Studio, then paste each public image URL into the matching team member record. The official logo and original leadership portraits must be supplied as image files before they can be accurately cropped or edited.\n\nSee PROJECT_STATUS.md for progress.
