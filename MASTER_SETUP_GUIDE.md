# Master Setup Guide — Arya Portfolio Sakura × Laras

This is the single-file operational guide for installation, Supabase setup, `/config`, deployment, and maintenance. More detail is available in `docs/`.

## 1. Install locally

Requirements: Node.js 20.9+ and npm.

```bash
npm ci
cp .env.example .env.local   # macOS/Linux
npm run dev
```

PowerShell copy command:

```powershell
Copy-Item .env.example .env.local
```

The public site works with fallback content before Supabase is connected.

## 2. Create Supabase resources

Create one Supabase project.

Collect:

- project URL;
- publishable key;
- secret key or legacy service-role key;
- optional database connection strings for Prisma CLI.

Create the owner:

```text
Authentication → Users → Add user
```

Copy the confirmed user's email and UUID. The password is used directly on `/config` and must not be stored in environment variables.

## 3. Create database schema

Open Supabase SQL Editor and run the complete file:

```text
supabase/schema.sql
```

It creates settings, projects, metrics, media, posts, guestbook, revisions, indexes, and RLS enablement.

## 4. Fill `.env.local`

Required:

```env
NEXT_PUBLIC_SUPABASE_URL="https://PROJECT_REF.supabase.co"
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY="sb_publishable_..."
SUPABASE_SERVICE_ROLE_KEY="sb_secret_..."
SUPABASE_STORAGE_BUCKET="portfolio-media"
GUESTBOOK_HASH_SALT="LONG_RANDOM_VALUE"
CONFIG_ADMIN_EMAIL="OWNER_EMAIL"
CONFIG_ADMIN_USER_ID="OWNER_AUTH_UUID"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
FORCE_SEED="false"
```

Generate guestbook salt:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Never expose `SUPABASE_SERVICE_ROLE_KEY`, never commit `.env.local`, and never paste secrets into chat.

Validate:

```bash
npm run env:check
```

## 5. Seed initial content and Storage

```bash
npm run db:seed
```

Normal seed mode is safe insert-only:

- creates the image bucket if missing;
- inserts missing defaults;
- preserves matching customized records;
- removes retired JalaAgent rows.

Never set `FORCE_SEED=true` on customized production data without a backup. It intentionally restores bundled defaults over matching records.

Validate Supabase:

```bash
npm run supabase:check
```

## 6. Use `/config`

Start the app:

```bash
npm run dev
```

Open:

```text
http://localhost:3000/config
```

Enter the Supabase Auth owner's password.

The dashboard manages:

- hero and Sakura artwork;
- identity, biography, location, timezone, contact, and SEO;
- statistics/signals;
- achievements and certificates;
- journey, education, languages, skills, tools, Now, and active builds;
- projects, case studies, covers, galleries, metrics, order, draft/publish, and homepage feature state;
- writing/MDX, categories, tags, covers, draft/publish;
- guestbook approval/rejection/deletion;
- revision restore.

Important:

- `Published` controls whether a project or article is public.
- `Featured on home` controls Selected Work only.
- Published non-featured projects remain in `/work`.
- Guestbook entries are pending until approved.
- Keep unverified testimonials hidden.

## 7. Verify before deployment

```bash
npm run lint
npm run typecheck
npm run build
```

Or:

```bash
npm run check
```

Test:

```text
/
/work
/work/laras
/writing
/config
```

Also test upload, guestbook moderation, mobile menu, command menu, keyboard navigation, and reduced motion.

## 8. Deploy to Vercel

Import the project to Vercel.

Use:

```text
Framework: Next.js
Install: npm ci
Build: npm run build
Output: automatic
```

Add all required environment variables in Vercel Production. Do not add the admin password. Keep `FORCE_SEED` false/unset.

For preview deployments, either use fallback content or a separate staging Supabase project. Avoid allowing previews to mutate production.

Add the custom domain, then set:

```env
NEXT_PUBLIC_SITE_URL="https://FINAL_DOMAIN"
```

Redeploy after changing environment variables.

## 9. Production smoke test

Verify:

- homepage and archives;
- Laras case study;
- article pages;
- `/config` login/logout;
- setting save;
- project and article editing;
- image upload;
- guestbook pending/approve/public flow;
- feeds, sitemap, robots, manifest;
- social and certificate links;
- mobile and keyboard access.

## 10. Safe maintenance

- Manage normal content through `/config`.
- Do not seed on every deploy.
- Back up before schema changes, bulk edits, or forced seed.
- Update both `prisma/schema.prisma` and `supabase/schema.sql` for schema changes.
- Keep migrations additive.
- Do not run `prisma db push` casually against production.
- Keep RLS enabled and secrets server-only.
- The Revision table is an undo aid, not a full backup.

## 11. Fast troubleshooting

### `/config` not configured

Check URL, publishable key, admin email, and admin UUID. Restart/redeploy.

### Correct password rejected

Admin email or UUID probably does not match the Supabase Auth user, or the user is not confirmed.

### Public site shows fallback content

Check Supabase URL and server secret key, then run `npm run supabase:check`.

### Upload fails

Check bucket name, public bucket existence, 8 MB limit, allowed image format, service key, and admin session.

### Guestbook entry missing

Approve the pending entry in `/config`.

### Production metadata shows old domain

Update `NEXT_PUBLIC_SITE_URL` and redeploy.

## 12. AI agent rules

Before allowing an agent to edit, provide:

- `AGENTS.md`;
- `AI_AGENT_HANDOFF.md`;
- `HANDOFF_PROMPT_FOR_AI_AGENT.txt`;
- this guide;
- the entire source ZIP.

The agent must not fabricate content, restore JalaAgent, expose secrets, make destructive schema changes, push Git without permission, or remove `/config` editability.
