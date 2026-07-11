# Handoff Validation

Validation performed after adding the installation and AI-agent handoff package.

## Passed

- `npm ci --ignore-scripts`
- `npm run lint`
- `npm run typecheck`
- `NEXT_TELEMETRY_DISABLED=1 npm run build`
- production build generated all 25 application routes
- `npm run env:check` tested with placeholder values; no secret values printed
- ZIP contents reviewed to exclude local secrets and runtime dependencies

## Build route summary

- `/`
- `/work`
- `/work/[slug]`
- `/writing`
- `/notes/[slug]`
- `/config` and admin child routes
- contact, GitHub, guestbook, config, feed, sitemap, robots, and manifest routes

## Not run in this environment

- `npm run supabase:check` against the owner's real Supabase project
- live `/config` authentication with the owner's user
- live Storage upload
- guestbook insert and moderation against production
- Vercel custom-domain audit

Those require the owner's private credentials and are covered by the setup and release checklists.
