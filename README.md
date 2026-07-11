# Arya Portfolio — Sakura Technical Editorial

> Start with `START_HERE.md`. AI coding agents must also read `AGENTS.md` and `AI_AGENT_HANDOFF.md`.

A content-rich personal portfolio for Arya Rizky Ardhi Pratama, rebuilt in Next.js with a Japanese ink-and-sakura editorial direction. The redesign preserves the complete personal content from the original portfolio while replacing its generic AI-template appearance with a calmer, more credible visual system.

## Included personal content

The bundled fallback content includes:

- identity, biography, location, timezone, availability, and social links;
- seven retained project records with KontrakPaham, GriyaLapor, and Laras as the public featured sequence; WirtzBot remains a private draft;
- four portfolio signals: active projects, Laras verticals, RAG vectors, and competition placements;
- three verified competition achievements with a downloadable certificate bundle;
- six journey milestones;
- education at SMAN 16 Surabaya and Universitas Airlangga Faculty of Law;
- Indonesian, Javanese, and English language information;
- six technical skill groups;
- three active builds and a complete Now section;
- six tool categories containing 24 tools and working-environment details;
- project feedback entries, configurable individually;
- four technical and reflective articles;
- contact, moderated guestbook, SEO, RSS, JSON Feed, GitHub statistics, searchable archives, and responsive case studies.

See `MIGRATION_MAP.md` for the old-to-new content map.

## Stack

- Next.js 16 / React 19
- Supabase PostgreSQL for persistent content
- Supabase Auth for the single-owner `/config` login
- Supabase Storage for images and project media
- Prisma retained as the schema and migration representation
- MDX Editor for notes
- Vercel deployment

## Local start without Supabase

The public website has complete bundled fallback content:

```bash
npm install
npm run dev
```

Run the complete verification suite with:

```bash
npm run check
```

Environment and Supabase verification helpers:

```bash
npm run env:check
npm run supabase:check
npm run setup:check
```

The `/config` dashboard requires Supabase credentials.

## Supabase setup

1. Create a Supabase project.
2. Create the owner account in **Authentication → Users**.
3. Run `supabase/schema.sql` in the Supabase SQL Editor.
4. Copy `.env.example` to `.env.local` and fill the required values.
5. Run `npm run env:check`.
6. Run `npm run db:seed` once. The seed is safe insert-only by default and loads `.env.local`.
7. Run `npm run supabase:check`.
8. Add the same environment variables to Vercel.

`DATABASE_URL` and `DIRECT_URL` are only needed for Prisma CLI workflows. Runtime data access uses the server-side Supabase client.

## `/config` capabilities

Open `/config`, enter the configured owner password, and manage:

- the real public website through a same-origin visual canvas: click outlined text, type in place, switch between desktop/tablet/mobile, and save with revision protection;
- homepage, project case-study, and note preview routes from the page selector;

- hero text and Sakura artwork;
- biography, location, timezone, practice, and experience;
- homepage statistics;
- achievements, certificate links, milestones, education, and languages;
- grouped skills and tools;
- current builds, Now focus, and personal context;
- project feedback visibility;
- social links, contact copy, and SEO;
- projects, order, featured state, publication state, covers, media, metrics, links, and complete case-study chapters;
- notes, MDX content, publication state, and media;
- moderated guestbook entries with approve, reject, delete, and restore;
- revision history and restore.

Structured lists in Site Settings use one item per line. The expected format is written above every field. Reordering lines changes the public order.

The visual canvas covers text that is safe to edit in place. Use the expandable management sections below it for media, URLs, SEO, structured collection changes, Markdown/MDX bodies, draft/publication controls, ordering, moderation, and revision restore. These sections preserve the complete capability of the previous form-based dashboard.


## Discovery and interaction layer

The portfolio now includes:

- `Ctrl/Cmd + K` quick navigation across chapters, projects, writing, email, and social links;
- `/work` as a searchable and filterable project archive;
- `/writing` as a searchable and filterable writing archive;
- a moderated public guestbook with honeypot protection, hashed-IP rate limiting, and no email collection;
- custom loading and 404 states;
- richer footer navigation and per-page canonical metadata / structured data.

## Guestbook setup

The guestbook requires the updated `supabase/schema.sql`. Existing deployments should run the file again; all additions use `IF NOT EXISTS`. Add a private `GUESTBOOK_HASH_SALT` in local and Vercel environments. Entries arrive as `pending` and appear publicly only after approval in `/config`.

## Persistence

- Content: Supabase PostgreSQL
- Authentication: Supabase Auth cookies
- Media: Supabase Storage
- Hosting: Vercel

Restarting or redeploying Vercel does not remove content.

## Design system

- Paper: warm off-white
- Ink: near-black
- Accent: Sakura rose
- Display: Bodoni Moda with Japanese Mincho support
- Body: Manrope
- Metadata: IBM Plex Mono
- Motion: restrained reveal, reading progress, Sakura atmosphere, Laras architecture motion, chapter navigation, project plate hover, command navigation, and disclosure interactions
- Accessibility: skip link, global `prefers-reduced-motion`, readable contrast, semantic navigation, keyboard command menu, focus-visible states, and responsive layouts from narrow mobile to wide desktop

The generated Sakura hero artwork is stored locally as an optimized WebP asset and can be replaced from `/config`. Certificate preview images are also bundled and can be replaced through the achievement image URL field.


## Retired content migration

JalaAgent has been retired from this portfolio and replaced by Laras. Running `npm run db:seed` removes the old project and article rows before seeding Laras. The public content layer also excludes the retired slug immediately, so it cannot reappear from an older database between deployment and reseeding.

See `FINAL_REVIEW.md` for the final design judgment, scoring, and the remaining honest limitation.


## Complete setup and handoff documentation

- `START_HERE.md` — master setup sequence and documentation map.
- `MASTER_SETUP_GUIDE.md` — complete installation-to-production guide in one file.
- `CREDENTIALS_WORKSHEET.example.md` — safe placeholder worksheet for setup.
- `AGENTS.md` — non-negotiable rules for AI coding agents.
- `AI_AGENT_HANDOFF.md` — architecture and continuation brief.
- `HANDOFF_PROMPT_FOR_AI_AGENT.txt` — ready-to-paste agent prompt.
- `docs/01_LOCAL_INSTALLATION.md` — local installation.
- `docs/02_SUPABASE_DATABASE_SETUP.md` — Auth, database, Storage, schema, and seed.
- `docs/03_ENVIRONMENT_VARIABLES.md` — every environment variable.
- `docs/04_CONFIG_DASHBOARD_GUIDE.md` — complete `/config` usage.
- `docs/05_VERCEL_DEPLOYMENT.md` — deployment and domain setup.
- `docs/06_CONTENT_FORMATS.md` — exact structured-field formats.
- `docs/07_BACKUP_MAINTENANCE_TROUBLESHOOTING.md` — maintenance and recovery.
- `docs/08_RELEASE_CHECKLIST.md` — final QA checklist.
