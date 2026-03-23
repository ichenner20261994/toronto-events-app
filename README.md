# CityScout Toronto Product App

A product-oriented Toronto events app built with Next.js, Supabase, and Vercel Cron.

## Added in this version

- User login page with Supabase magic link flow
- Save button wired to `user_favorites`
- Newsletter subscription API and table
- SEO landing pages at `/seo/...`
- Admin event editor with featured rank, image, and SEO fields
- Better branded UI
- Featured events module on homepage

## Required environment variables

Copy `.env.example` into `.env.local` and fill in:

- `ANTHROPIC_API_KEY`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `CRON_SECRET`
- `ADMIN_API_KEY`
- `ADMIN_EMAILS`

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in SQL Editor.
3. In Supabase Auth, enable email login and magic link.
4. Add your local and production site URLs to Auth redirect URLs.
5. Create the `event-images` storage bucket if not already present.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Use Vercel. Add the environment variables in Project Settings and deploy to production.

## Notes

- The save button is fully wired to Supabase. The `/favorites` page is intentionally lightweight and can be finished next by rendering the signed-in user's records.
- Admin APIs are protected with `ADMIN_API_KEY` in this version.
- Vercel Cron hits `/api/cron-refresh` once daily.
