# 05 — Vercel Deployment

## Before deployment

Run locally:

```bash
npm ci
npm run check
```

With Supabase configured:

```bash
npm run env:check
npm run supabase:check
```

Confirm that `/config` works locally before deploying.

## Import project to Vercel

Connect the Git repository or upload/import the project.

Expected settings:

```text
Framework preset: Next.js
Install command: npm ci
Build command: npm run build
Output directory: automatic / Next.js default
Node.js: 20.9+ compatible version
```

If the repository contains the project inside an outer directory, set Vercel's Root Directory to the folder containing `package.json`.

## Add environment variables

Add all required variables from `.env.example` under Vercel Project Settings → Environment Variables.

Required in Production:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
SUPABASE_SERVICE_ROLE_KEY
SUPABASE_STORAGE_BUCKET
GUESTBOOK_HASH_SALT
CONFIG_ADMIN_EMAIL
CONFIG_ADMIN_USER_ID
NEXT_PUBLIC_SITE_URL
```

`DATABASE_URL` and `DIRECT_URL` are optional for this runtime.

Security:

- keep the Supabase secret/service-role key server-only;
- never expose it with a `NEXT_PUBLIC_` name;
- never store the admin password in Vercel variables;
- leave `FORCE_SEED` unset or false.

## Preview environments

Do not casually point public preview deployments at the production Supabase project.

Safer options:

1. previews run with fallback content and no Supabase variables; or
2. previews use a separate staging Supabase project.

This prevents preview code from mutating production content.

## Deploy

Deploy after variables are saved. Environment changes require a new deployment to affect the application.

## Custom domain

Add the intended domain in Vercel.

After DNS is valid:

1. set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin without trailing slash;
2. redeploy;
3. verify canonical tags, sitemap, feeds, structured data, manifest, and social preview;
4. optionally set the same Site URL in Supabase Auth project URL settings for consistency.

## Production smoke test

Check:

```text
/
/work
/work/laras
/writing
/config
/feed.xml
/feed.json
/sitemap.xml
/robots.txt
/manifest.webmanifest
```

Test functionality:

- `/config` login and logout;
- change one harmless setting and restore it;
- image upload;
- project draft and preview;
- guestbook submit → pending → approve → public;
- command menu;
- mobile menu;
- email/social links;
- certificate links;
- 404 page;
- reduced-motion preference.

## Production performance review

After deployment, run a browser performance/accessibility audit and check:

- Largest Contentful Paint for the Sakura hero;
- image sizes and dimensions;
- layout shifts;
- keyboard navigation;
- mobile menu usability;
- contrast and focus indicators;
- broken external links;
- server logs for Supabase or guestbook failures.

## Rollback

If application code breaks, use Vercel deployment rollback.

If content breaks:

- use `/config` revision restore for a recent supported change;
- otherwise restore from a proper database backup.

A code rollback does not automatically roll back database content or schema.
