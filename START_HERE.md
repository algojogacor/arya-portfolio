# Start Here — Arya Portfolio Sakura × Laras

This is the master entry point for humans and AI coding agents.

## What this project is

A production-oriented personal portfolio built with Next.js 16, React 19, Supabase, and Vercel. The public website has bundled fallback content so it can render without a database, while persistent content, `/config`, uploads, revisions, and the moderated guestbook use Supabase.

## Recommended setup order

1. Read `AGENTS.md` before changing code.
2. Install Node.js 20.9 or newer.
3. Run `npm ci`.
4. Create a Supabase project.
5. Create the single owner in Supabase Authentication.
6. Run `supabase/schema.sql` in Supabase SQL Editor.
7. Copy `.env.example` to `.env.local` and fill it.
8. Run `npm run env:check`.
9. Run `npm run db:seed` once for initial data and the media bucket.
10. Run `npm run supabase:check`.
11. Run `npm run dev` and test `/`, `/work`, `/writing`, and `/config`.
12. Run `npm run check` before deployment.
13. Add the same environment variables to Vercel and deploy.

## Documentation map

- `docs/01_LOCAL_INSTALLATION.md` — install and run locally.
- `docs/02_SUPABASE_DATABASE_SETUP.md` — database, Auth, Storage, schema, seed, and verification.
- `docs/03_ENVIRONMENT_VARIABLES.md` — every variable and where to obtain it.
- `docs/04_CONFIG_DASHBOARD_GUIDE.md` — how to manage all content through `/config`.
- `docs/05_VERCEL_DEPLOYMENT.md` — production deployment and custom domain.
- `docs/06_CONTENT_FORMATS.md` — exact formats used by structured settings fields.
- `docs/07_BACKUP_MAINTENANCE_TROUBLESHOOTING.md` — safe updates, backups, recovery, and common failures.
- `docs/08_RELEASE_CHECKLIST.md` — pre-release and post-release checks.
- `AI_AGENT_HANDOFF.md` — complete technical handoff and task rules.
- `HANDOFF_PROMPT_FOR_AI_AGENT.txt` — ready-to-paste prompt for another coding agent.

## Important safety rules

- Never expose `SUPABASE_SERVICE_ROLE_KEY` in browser code or a `NEXT_PUBLIC_*` variable.
- Never commit `.env.local`.
- Do not create public RLS policies unless the architecture is deliberately changed. Public reads currently happen server-side.
- Do not run `FORCE_SEED=true` on a customized production database without a verified backup.
- Do not run `prisma db push` against production casually. Review schema changes first.
- JalaAgent is retired. Preserve the approved featured order: KontrakPaham, GriyaLapor, then Laras; keep WirtzBot private.
- Do not invent achievements, screenshots, testimonials, metrics, or project outcomes.

## Fast commands

```bash
npm ci
npm run env:check
npm run db:seed
npm run supabase:check
npm run dev
npm run check
```
