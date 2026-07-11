# 02 — Supabase Database, Auth, and Storage Setup

## Architecture summary

Supabase provides three services for this project:

1. PostgreSQL for portfolio content and revisions.
2. Auth for the single `/config` owner.
3. Storage for project covers, gallery images, profile media, note covers, and diagrams.

Public database access is performed by server code. RLS remains enabled and no anon table policies are required by the current architecture.

## Step 1 — Create a Supabase project

Create a new Supabase project and record:

- project URL;
- publishable key;
- secret key or legacy service-role key;
- database password only when Prisma CLI connections are needed.

Never put the secret/service-role key in browser code or a `NEXT_PUBLIC_*` environment variable.

## Step 2 — Create the owner Auth user

In Supabase Dashboard:

```text
Authentication → Users → Add user
```

Create exactly one owner account using the email that will become `CONFIG_ADMIN_EMAIL`.

Requirements:

- use a strong password;
- make sure the user is confirmed/active;
- copy the user's UUID exactly into `CONFIG_ADMIN_USER_ID`;
- do not put the password in `.env.local`.

The `/config` login form asks only for the password. The owner email remains server-side in the environment.

## Step 3 — Run the schema

Open:

```text
SQL Editor → New query
```

Copy the complete contents of:

```text
supabase/schema.sql
```

Run it once.

The schema creates:

- `SiteSettings`
- `Project`
- `ProjectMetric`
- `ProjectMedia`
- `Post`
- `GuestbookEntry`
- `Revision`
- supporting indexes
- RLS enablement

The SQL is intentionally additive and includes `IF NOT EXISTS` / `ADD COLUMN IF NOT EXISTS`, so it can be re-run for this version. Still take a backup before future production migrations.

## Step 4 — Configure `.env.local`

Complete at minimum:

```env
NEXT_PUBLIC_SUPABASE_URL="..."
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="..."
SUPABASE_SERVICE_ROLE_KEY="..."
SUPABASE_STORAGE_BUCKET="portfolio-media"
GUESTBOOK_HASH_SALT="..."
CONFIG_ADMIN_EMAIL="..."
CONFIG_ADMIN_USER_ID="..."
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

Run:

```bash
npm run env:check
```

## Step 5 — Seed initial content and Storage

```bash
npm run db:seed
```

The seed creates `portfolio-media` as a public image bucket when absent. It also inserts missing bundled content.

### Safe seed behavior

Normal mode is insert-only for matching content:

```env
FORCE_SEED="false"
```

It will not replace customized `SiteSettings/main`, projects with existing slugs, or posts with existing slugs.

### Forced default restoration

`FORCE_SEED=true` overwrites matching bundled records. Use it only when intentionally restoring defaults, after a verified backup, and with explicit owner approval.

Never leave `FORCE_SEED=true` configured in Vercel.

## Step 6 — Verify the complete setup

```bash
npm run supabase:check
```

The script checks:

- every required table is queryable;
- the Storage bucket exists;
- `CONFIG_ADMIN_USER_ID` exists in Supabase Auth;
- the Auth user's email matches `CONFIG_ADMIN_EMAIL`.

No secret values are printed.

## Storage details

Default bucket:

```text
portfolio-media
```

Uploads use these folders:

```text
projects/
profile/
notes/
diagrams/
```

Limits enforced by the application:

- maximum 8 MB;
- JPEG, PNG, WebP, AVIF, or GIF;
- authenticated admin only.

The bucket is public because `/config` stores public URLs used by portfolio pages. Do not upload private documents or secrets to this bucket.

## RLS and access model

RLS is enabled on all application tables. There are intentionally no public anon policies.

Why this works:

- public pages execute server-side and use the server secret key;
- admin actions execute server-side after owner authentication;
- guestbook submissions call a server route that validates and inserts pending entries;
- browser code never receives the server secret key.

Do not add `SELECT *` or unrestricted insert/update anon policies merely to make a client-side query work. Fix the server data path instead unless the architecture is intentionally redesigned.

## Prisma connections — optional

The normal deployed application does not require `DATABASE_URL` or `DIRECT_URL`.

Use them only for reviewed Prisma CLI workflows:

- `DATABASE_URL`: transaction pooler, commonly port 6543, often with `pgbouncer=true`.
- `DIRECT_URL`: session/direct connection, commonly port 5432.

Avoid `npm run db:push` against production without reviewing the generated database changes and taking a backup.

## Updating the schema later

For every model change:

1. update `prisma/schema.prisma`;
2. add an additive migration statement to `supabase/schema.sql`;
3. update type parsing and fallback data when applicable;
4. update `/config` fields/actions when content must be editable;
5. test on a disposable or staging Supabase project;
6. back up production;
7. run the reviewed SQL in production;
8. run `npm run supabase:check`;
9. deploy application code.
