# Repository Instructions for AI Coding Agents

Read this file before making any change.

## Product intent

This portfolio represents Arya Rizky Ardhi Pratama. It combines a Japanese Sakura ink-wash editorial identity with detailed technical case studies and personal information. The experience must feel refined, credible, restrained, and handcrafted rather than like a generic AI-generated portfolio template.

## Non-negotiable content rules

- Homepage project order is KontrakPaham first, GriyaLapor second, and Laras third. WirtzBot remains private until the owner explicitly republishes it.
- JalaAgent is retired and must not return in public content, routes, seed data, or metadata.
- Preserve all verified personal content already present: projects, skills, journey, education, languages, achievements, certificates, tools, Now, writing, guestbook, and contact links.
- Never fabricate screenshots, social proof, awards, metrics, dates, client names, or outcomes.
- Unverified testimonials must remain hidden unless the owner explicitly approves them.
- New screenshots, projects, achievements, and writing should be manageable through `/config` whenever feasible.

## Architecture constraints

- Framework: Next.js App Router and React.
- Persistent content: Supabase PostgreSQL accessed server-side.
- Authentication: Supabase Auth, exactly one allowed owner identified by `CONFIG_ADMIN_EMAIL` and `CONFIG_ADMIN_USER_ID`.
- Media: Supabase Storage bucket configured by `SUPABASE_STORAGE_BUCKET`.
- Prisma is a schema representation and optional CLI workflow; deployed runtime reads and writes through Supabase SDK.
- Keep RLS enabled. The current architecture intentionally has no anon table policies because server-side privileged access performs data operations.
- Never expose the Supabase secret/service-role key to the client.
- Preserve bundled fallback content so the public site still renders when Supabase is absent.
- Schema changes must be additive and reflected in both `prisma/schema.prisma` and `supabase/schema.sql`.
- Prefer `CREATE TABLE IF NOT EXISTS` and `ALTER TABLE ... ADD COLUMN IF NOT EXISTS` for safe upgrade SQL. Do not drop production data.

## Design constraints

- Preserve the Sakura hero and warm paper / near-black ink / Sakura rose visual system.
- Typography hierarchy must remain editorial: display serif, readable sans body, monospace metadata.
- Avoid neon, glassmorphism, heavy gradients, floating-dashboard aesthetics, emoji decoration, and excessive rounded cards.
- Motion must have a purpose and remain subtle. Respect `prefers-reduced-motion` globally.
- Pointer-specific effects must not be required for comprehension and should be disabled or simplified on touch devices.
- Keep mobile reading order linear and usable at 320–420 px widths.
- Maintain keyboard navigation, focus-visible styles, skip links, semantic headings, and sufficient contrast.

## `/config` requirements

- The owner must be able to edit all significant personal content without source changes.
- Project creation must support title, slug, summary, role, period, status, case-study chapters, stack, features, metrics, cover, gallery, repository, live URL, featured state, publication state, and ordering.
- Writing must support Markdown/MDX, cover, category, tags, date, reading time, draft, and publication.
- Guestbook entries are pending by default and require moderation.
- Create a revision snapshot before destructive or mutating admin operations.

## Security rules

- Do not print, log, commit, or return secrets.
- Do not ask the user to paste secret keys, database passwords, or admin passwords into chat.
- Validate upload MIME type and size server-side.
- Preserve guestbook honeypot, timing validation, hashed-IP rate limiting, and moderation.
- Avoid dangerously rendering untrusted HTML.

## Working rules

- Use `npm` because the repository contains `package-lock.json`.
- Do not create a branch, commit, or push unless explicitly requested.
- Do not change the public domain assumption without updating canonical metadata, sitemap, manifest, and `NEXT_PUBLIC_SITE_URL` documentation.
- Keep dependencies lean. Justify any new runtime dependency.
- Update documentation when architecture, schema, environment variables, or setup changes.

## Required checks before handoff

```bash
npm run lint
npm run typecheck
npm run build
```

With Supabase credentials available, also run:

```bash
npm run env:check
npm run supabase:check
```

Verify at minimum:

- `/`
- `/work`
- `/work/laras`
- `/writing`
- one `/notes/[slug]` page
- `/config`
- guestbook submission and moderation
- media upload
- mobile menu
- command menu with `Ctrl/Cmd + K`
- keyboard-only navigation
- reduced-motion mode

## Handoff format

At completion, state exactly what changed, what was tested, what remains unverified, and provide a clean ZIP without `node_modules`, `.next`, `.env.local`, caches, or credentials.
