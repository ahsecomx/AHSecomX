# AHSecomX
Professional e-commerce growth and marketplace management agency website.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS v4
- Supabase PostgreSQL, Auth and Storage

## Local setup
1. Use Node.js 20.9 or newer.
2. Copy .env.example to .env.local.
3. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.
4. Run npm install, then npm run dev.
5. Open http://localhost:3000.

## Supabase
The initial migration is in supabase/migrations/202612130001_initial_schema.sql and has been applied to the connected Supabase project. RLS is enabled. Public registration is intentionally disabled. To bootstrap the first administrator, create a trusted user through Supabase Auth, then insert an owner role for that user's UUID into public.user_roles from the SQL editor.

## Security
Never expose a Supabase secret/service-role key in browser code. Keep lead and admin data protected by RLS. Review policies and admin CRUD validation before production.

See PROJECT_STATUS.md for progress.
