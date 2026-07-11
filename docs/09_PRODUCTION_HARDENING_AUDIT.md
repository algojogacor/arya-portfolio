# Production Hardening Audit

Date: 2026-07-11

Scope: source and local configuration only. This audit did not mutate production data, run a seed, apply SQL, upload media, or call destructive Supabase operations.

## Baseline

- Project root: `arya-portfolio-sakura-laras-100x/`.
- Runtime: Next.js 16 App Router, React 19, server-side Supabase SDK access, Supabase Auth, Supabase Storage, and Prisma as the schema representation.
- Public content can fall back to bundled data when Supabase is absent or a public query fails.
- Admin mutations use server actions and authenticated route handlers. The configured owner UUID is checked server-side.
- Persistent entities currently include site settings, projects, project metrics, project media, posts, guestbook entries, and basic revision snapshots.
- The repository had no Git commits when the audit began. Git was initialized locally for the owner-requested phased history.
- `.env.local`, `node_modules`, `.next`, logs, and Graphify output are ignored. `.env.local` is not tracked.
- Laras is the first fallback project, published, featured, and ordered first.
- JalaAgent is absent from public fallback records and public queries. Remaining string matches are retirement guards, cleanup code, QA checks, or documentation.

## Reproduced and source-verified editor failures

1. The visual editor mutates DOM inside an iframe with `contentEditable`, `innerText`, and `execCommand`. React does not render from the editor draft, so the visible DOM and the data sent to the server can diverge.
2. Delete, add, reorder, boolean, URL, image, and structured-list changes have no inline draft controls. Clicking an outlined element only covers a subset of string fields.
3. Changing preview route reloads the iframe from persisted public content. Draft data is not supplied to the route, so changes are lost visually or replaced by server-rendered values.
4. Draft projects and posts are excluded from the preview route selector and public data functions.
5. The visual save action sends full JSON blobs but only persists a small project/post field whitelist. It does not save project metrics, project media, most project metadata, post metadata/body, add/delete operations, or ordering.
6. Save errors throw or redirect without returning structured state to the editor. There is no reliable Saving, Saved, validation, network, or conflict status. A failed save can look like an inert button.
7. The admin dashboard calls public data functions that silently inject fallback settings, projects, and posts. Fallback project/post IDs do not exist in the database, and the visual save loop skips missing rows. This directly explains edits that appear possible but do not persist.
8. There is no real draft-history model. Undo delegates to deprecated DOM editing behavior, while Reset reloads persisted public content rather than a versioned editor snapshot.

## CMS reliability risks

- The visual save writes settings, then projects, then posts as independent Supabase requests. A later failure leaves earlier writes committed.
- Project save updates the project, deletes metrics/media, and reinserts relations in separate operations. Reorder performs one update per project. Both can partially succeed.
- No optimistic concurrency/version check protects against stale writes from two tabs.
- Generic recursive JSON checks are not field-level schemas and cannot return precise validation errors.
- Revision restore overwrites data without first recording the state being replaced. Revision records contain only a snapshot and timestamp.
- Admin queries hide database failures behind public fallback content instead of showing an actionable admin error.
- Destructive project/post forms have no confirmation UI. Duplicate operations are absent.

## Security and operations risks

- Media upload trusts the reported MIME type and file extension; it does not decode, sanitize, strip metadata, resize, or track usage.
- The contact endpoint logs metadata, waits, and returns success without persisting or delivering the message.
- Guestbook rate limiting is a count-then-insert sequence and is not atomic under concurrency.
- No Content Security Policy or complete production security-header set is configured.
- No structured request IDs, production error tracking, health checks, or mutation audit log exist.
- There is one small unit test and no integration, authenticated E2E, accessibility, visual-regression, or CI suite.

## Data-model risks

- Achievements, milestones, education, languages, skills, tools, current-building items, and testimonials are large JSON collections in `SiteSettings` without stable row IDs or per-item concurrency.
- No media asset or contact message table exists.
- Public reads use broad `noStore`, causing repeated Supabase requests and preventing targeted cache invalidation.

## Migration plan

1. Checkpoint the audited prototype in Git.
2. Introduce a typed `PortfolioDraft` model, field/entity operations, history reducer, local autosave, and tests.
3. Render the real editorial React components from draft props inside the config route. Remove iframe DOM mutation and deprecated undo behavior.
4. Add a responsive inspector and complete draft CRUD for settings, projects, metrics/media, posts, and structured collections.
5. Add server-side schemas and a single PostgreSQL RPC transaction with optimistic concurrency, changed-field revisions, request IDs, and structured action results.
6. Split admin database reads from public fallback reads. Admin must return database records or an explicit error, never editable fallback records.
7. Add additive schema migrations for mature structured content, media assets, contacts, revision metadata, and audit fields with compatibility reads during transition.
8. Harden media, contact, guestbook, caching, metadata, images/fonts, headers, observability, backup/import/export, and secure draft previews.
9. Add unit, integration, Playwright E2E, accessibility, visual regression, CI, QA reports, migration reports, and release documentation.

## Planned commit sequence

1. `chore(audit): checkpoint current visual editor state`
2. `refactor(editor): replace DOM mutation preview with draft render pipeline`
3. `fix(cms): make saves atomic validated and conflict safe`
4. `feat(config): complete inspector CRUD autosave and history`
5. `feat(revisions): add diff compare preview and safe restore`
6. `feat(media): add sanitized tracked media library`
7. `feat(contact): persist contact messages and admin inbox`
8. `security(app): harden guestbook uploads headers and audit logs`
9. `perf(content): add cache tags image and font optimization`
10. `feat(preview): add secure draft preview and content portability`
11. `test(e2e): add integration accessibility and visual coverage`
12. `ci: add production verification workflow`
13. `docs: finalize setup migration QA and release guides`

Commit names may be split further when a phase contains independently reviewable migrations or tests.
