# AHSecomX

Premium e-commerce growth and marketplace management agency website.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase Postgres, Auth and Storage

## Getting started
1. Install Node.js 20.9+.
2. Copy `.env.example` to `.env.local` and set the Supabase project URL and publishable key.
3. Install dependencies with `npm install`.
4. Run `npm run dev` and open http://localhost:3000.

## Environment
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Never put a Supabase secret/service-role key in a browser-exposed variable.

## Supabase setup
Apply `supabase/migrations/202612130001_initial_schema.sql` to the existing project. Tables use RLS. Public access is limited to published content; leads and admin data are private. Create the first administrator by promoting a trusted authenticated account through the Supabase SQL editor; public admin registration is intentionally disabled.

## Current phase
See [PROJECT_STATUS.md](./PROJECT_STATUS.md).
