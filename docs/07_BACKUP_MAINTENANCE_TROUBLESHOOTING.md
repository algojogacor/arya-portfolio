# 07 — Backup, Maintenance, and Troubleshooting

## Backup strategy

The Revision table is useful for recent undo operations, but it is not a complete backup system.

Before schema changes, forced seed, bulk edits, or ownership changes, preserve:

1. PostgreSQL data.
2. Supabase Storage files.
3. Current environment variable names and ownership identifiers.
4. The currently deployed source ZIP or Git commit.

Use Supabase backup/export tools available for the project, or `pg_dump` with a reviewed direct connection. Store backups securely and never commit database credentials.

## Routine update workflow

1. Create a backup for meaningful production changes.
2. Make code changes locally.
3. Update both Prisma and SQL schema representations when necessary.
4. Run `npm run check`.
5. Test against staging or local Supabase.
6. Apply additive production SQL.
7. Run `npm run supabase:check`.
8. Deploy.
9. Run production smoke tests.

Do not run the seed on every deploy. Production content persists in Supabase and should be managed through `/config`.

## Dependency updates

Use npm:

```bash
npm outdated
npm update
npm run check
```

For major framework upgrades:

- read official migration notes;
- update one major dependency family at a time;
- test MDX Editor, Supabase SSR Auth, server actions, route handlers, and build output;
- verify mobile and reduced motion again.

## `/config` says authentication is not configured

Missing one or more:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
CONFIG_ADMIN_EMAIL
CONFIG_ADMIN_USER_ID
```

Restart local dev server or redeploy after changing variables.

## Password is correct but `/config` rejects it

Likely causes:

- wrong hidden admin email;
- wrong Auth UUID;
- user not confirmed;
- credentials from another Supabase project;
- old deployment without updated variables;
- temporary login attempt rate limit.

Run:

```bash
npm run supabase:check
```

## Public site shows fallback content instead of `/config` edits

Check:

```text
NEXT_PUBLIC_SUPABASE_URL
SUPABASE_SERVICE_ROLE_KEY
```

Then verify tables:

```bash
npm run supabase:check
```

Also confirm the updated setting/project/post is published where applicable.

## `npm run db:seed` cannot find variables

The current seed loads `.env.local` first and `.env` second. Confirm the file is named exactly `.env.local` and that commands run from the directory containing `package.json`.

## Seed did not replace customized content

This is intentional safe behavior. Existing matching records are preserved.

Only use `FORCE_SEED=true` when explicitly restoring defaults after a backup.

## Image upload fails

Check:

- authenticated `/config` session;
- service/secret key is valid;
- bucket exists and name matches `SUPABASE_STORAGE_BUCKET`;
- file is an allowed image format;
- file is under 8 MB;
- bucket is public;
- server logs contain no Storage permission error.

Run:

```bash
npm run supabase:check
```

## Guestbook returns 503

Supabase runtime database variables are missing or invalid.

## Guestbook returns 429

The same visitor fingerprint submitted too many entries within the ten-minute window. This is intentional rate limiting.

## Guestbook entry is not public

New entries are always pending. Approve them in `/config`.

## Guestbook spam appears

- reject/delete entries;
- keep moderation required;
- rotate `GUESTBOOK_HASH_SALT` only when necessary;
- consider stronger rate limiting or a challenge only if spam volume justifies it;
- never switch to automatic publishing.

## GitHub statistics are unavailable

The public portfolio should still render. Check the GitHub API route, repository URL format, network errors, and rate limits. Do not make GitHub statistics a hard dependency for project content.

## Build succeeds locally but fails on Vercel

Compare:

- Node version;
- environment variables;
- case-sensitive file names;
- project Root Directory;
- install command;
- build logs;
- whether a secret is missing in Preview or Production scope.

Use:

```bash
npm ci
npm run check
```

on a clean local checkout.

## Domain changed but metadata still uses old URL

Update `NEXT_PUBLIC_SITE_URL`, redeploy, and inspect:

- canonical URL;
- Open Graph URL;
- sitemap;
- RSS/JSON feeds;
- structured data;
- manifest.

## Database schema drift

Treat `prisma/schema.prisma` and `supabase/schema.sql` as paired representations. If one changes without the other, reconcile them before deployment. Do not guess production schema state; inspect it and test migrations on staging.

## Secret exposure response

If a secret/service-role key or database password is exposed:

1. revoke/rotate it in Supabase immediately;
2. update local and Vercel variables;
3. redeploy;
4. review logs and database changes;
5. remove the secret from files, messages, commits, and artifacts;
6. rotate related credentials if exposure scope is unclear.
