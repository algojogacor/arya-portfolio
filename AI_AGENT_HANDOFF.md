# AI Agent Handoff — Arya Portfolio Sakura × Laras

## Mission

Maintain and extend a production-ready personal portfolio for Arya Rizky Ardhi Pratama. The portfolio should be highly polished, content-rich, easy to configure, secure, responsive, and visually distinctive through a Japanese Sakura ink-wash editorial direction.

## Current system

### Public routes

- `/` — editorial homepage.
- `/work` — searchable/filterable project archive.
- `/work/[slug]` — project case study.
- `/writing` — searchable/filterable writing archive.
- `/notes/[slug]` — article page.
- `/config` — owner password login.
- `/config/dashboard` — settings, projects, notes, guestbook moderation, revisions.
- `/feed.xml`, `/feed.json`, `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` — discovery metadata.

### Data model

- `SiteSettings` — identity, hero, profile, signals, achievements, milestones, education, languages, grouped skills, current builds, Now, tools, testimonials, guestbook copy, links, contact, and SEO.
- `Project` — project overview and case-study text.
- `ProjectMetric` — ordered project metrics.
- `ProjectMedia` — ordered project gallery.
- `Post` — writing/notes.
- `GuestbookEntry` — pending/approved/rejected public messages.
- `Revision` — snapshots before admin mutations.

### Data access

- Public pages and admin actions read/write through a server-only Supabase client.
- Supabase secret/service-role access bypasses RLS; therefore it must remain server-only.
- Supabase Auth session cookies protect `/config`.
- `CONFIG_ADMIN_USER_ID` is checked against authenticated claims, so knowing the hidden email alone is insufficient.
- The public site falls back to data in `src/lib/portfolio-data.ts` when the database is unavailable.

### Storage

- `/config` uploads supported images to the public Supabase Storage bucket.
- Maximum upload size is 8 MB.
- Supported formats: JPEG, PNG, WebP, AVIF, GIF.
- Folders: `projects`, `profile`, `notes`, `diagrams`.

## Setup contract

1. `npm ci`.
2. Create Supabase project and confirmed admin Auth user.
3. Run `supabase/schema.sql`.
4. Create `.env.local` from `.env.example`.
5. `npm run env:check`.
6. `npm run db:seed` in safe insert-only mode.
7. `npm run supabase:check`.
8. `npm run check`.
9. Deploy to Vercel with the same environment variables.

## Seed behavior

`npm run db:seed` now prefers `.env.local` and is safe by default:

- creates the configured Storage bucket if absent;
- inserts bundled settings only when `SiteSettings/main` is absent;
- inserts bundled projects/posts only when their slug is absent;
- removes intentionally retired JalaAgent records;
- does not overwrite customized matching records unless `FORCE_SEED=true`.

`FORCE_SEED=true` is an emergency/default-restoration operation. Never use it on production without a backup and explicit owner approval.

## Content editing philosophy

- Use `/config` for owner content instead of editing fallback data after production setup.
- Keep fallback data representative and functional, but treat Supabase as production source of truth.
- New structured personal sections should be editable from Site Settings or their own admin CRUD UI.
- Do not increase homepage length indiscriminately. Preserve a strong sequence: opening → selected work → profile/evidence → lab/writing → guestbook → contact.
- Use archives for breadth; use homepage for curation.

## Quality bar

A change is not complete merely because it compiles. Evaluate:

- Does it improve the visitor’s understanding of Arya?
- Does it make verified work easier to inspect?
- Is it controllable through `/config`?
- Does it remain elegant without screenshots?
- Does it become even better when real screenshots are added later?
- Does it work with keyboard, touch, reduced motion, narrow mobile, and wide desktop?
- Does it preserve credible restraint rather than adding novelty for its own sake?

## Known owner plans

The owner will later add screenshots, more projects, more achievements, and other assets through `/config`. Do not block those additions with hard-coded layouts or fixed item counts. Components should gracefully handle zero, one, or many records.

## Do not do

- Do not restore JalaAgent.
- Do not fabricate visual product screens.
- Do not expose secrets.
- Do not make destructive schema changes.
- Do not add a public guestbook entry without moderation.
- Do not treat the Revision table as a complete backup system.
- Do not push Git changes unless requested.
