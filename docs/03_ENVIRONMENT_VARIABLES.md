# 03 — Environment Variables

Copy `.env.example` to `.env.local`. Never commit `.env.local`.

## Required variables

### `NEXT_PUBLIC_SUPABASE_URL`

Supabase project URL.

Example:

```env
NEXT_PUBLIC_SUPABASE_URL="https://abcdefghijklmnop.supabase.co"
```

This value is safe to expose to browser code.

### `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Browser-safe Supabase publishable key used by the SSR Auth client.

Example:

```env
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="sb_publishable_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

A legacy anon key may work, but the current publishable key is preferred.

### `SUPABASE_SERVICE_ROLE_KEY`

Server-only elevated Supabase key used for database and Storage operations.

The variable name is retained by the source code for compatibility. Its value may be a current Supabase secret key or a legacy service-role key.

Example:

```env
SUPABASE_SERVICE_ROLE_KEY="sb_secret_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
```

Critical rules:

- never rename it to `NEXT_PUBLIC_SUPABASE_SERVICE_ROLE_KEY`;
- never access it in a client component;
- never commit or paste it into chat;
- rotate it immediately if exposed.

### `SUPABASE_STORAGE_BUCKET`

Public image bucket used by `/config` uploads.

```env
SUPABASE_STORAGE_BUCKET="portfolio-media"
```

The seed creates it when missing.

### `GUESTBOOK_HASH_SALT`

Private random value used when hashing visitor IP addresses for rate limiting.

Generate a value:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Then set:

```env
GUESTBOOK_HASH_SALT="generated-value"
```

Use the same value across production deployments. Changing it does not break content, but changes rate-limit fingerprints.

### `CONFIG_ADMIN_EMAIL`

Email of the single Supabase Auth owner.

```env
CONFIG_ADMIN_EMAIL="admin@example.com"
```

The public login UI does not expose this value.

### `CONFIG_ADMIN_USER_ID`

Exact Supabase Auth UUID belonging to `CONFIG_ADMIN_EMAIL`.

```env
CONFIG_ADMIN_USER_ID="11111111-2222-3333-4444-555555555555"
```

A correct password still fails if this UUID does not match the signed-in user.

### `NEXT_PUBLIC_SITE_URL`

Canonical public origin without a trailing slash.

Local:

```env
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

Production:

```env
NEXT_PUBLIC_SITE_URL="https://portfolio.aryariap.my.id"
```

Used for canonical metadata, feeds, sitemap, structured data, and absolute URLs.

## Optional variables

### `DATABASE_URL`

Prisma transaction-pooler URL. Not required by normal application runtime.

### `DIRECT_URL`

Prisma session/direct connection. Not required by normal application runtime.

### `FORCE_SEED`

Safety switch for bundled default restoration.

```env
FORCE_SEED="false"
```

Do not set it to true unless intentionally replacing matching customized content after a backup.

## Local versus Vercel values

Recommended local `.env.local`:

```env
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

Recommended Vercel Production value:

```env
NEXT_PUBLIC_SITE_URL="https://your-production-domain.example"
```

Add all required variables to Vercel Production. Add them to Preview only when preview deployments should connect to a database. Prefer a separate staging Supabase project for previews rather than sharing production data.

## Verification

```bash
npm run env:check
```

Warnings include:

- missing required variables;
- short guestbook salt;
- trailing slash on site URL;
- accidental `FORCE_SEED=true`.

The script never prints variable contents.
