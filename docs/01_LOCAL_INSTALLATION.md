# 01 — Local Installation

## Requirements

- Node.js 20.9 or newer.
- npm included with Node.js.
- A modern browser.
- Optional for full features: a Supabase project.

The project uses `package-lock.json`, so use npm rather than switching package managers.

## Extract and enter the project

```bash
cd arya-portfolio-sakura-laras-100x
```

## Install dependencies

For a clean reproducible install:

```bash
npm ci
```

Use `npm install` only when intentionally updating dependencies or when the lockfile is unavailable.

## Run without Supabase

The public website includes bundled fallback data, so it can start immediately:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

Without Supabase:

- public pages render from fallback content;
- project and writing archives work;
- `/config` reports that admin authentication is not configured;
- media uploads, persistent edits, and guestbook storage are unavailable.

## Prepare local environment variables

macOS/Linux:

```bash
cp .env.example .env.local
```

PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Complete `.env.local` using `03_ENVIRONMENT_VARIABLES.md`, then run:

```bash
npm run env:check
```

The check prints variable names and status only. It does not print secret values.

## Initialize Supabase data

After Auth and the schema are ready:

```bash
npm run db:seed
```

The seed script:

- reads `.env.local` first, then `.env`;
- creates the configured public media bucket when absent;
- inserts bundled settings, projects, and posts only when missing;
- removes retired JalaAgent content;
- avoids overwriting existing customized matching records by default.

Verify Supabase:

```bash
npm run supabase:check
```

## Development commands

```bash
npm run dev          # development server
npm run lint         # ESLint
npm run typecheck    # TypeScript check
npm run build        # production build
npm run start        # run the built app
npm run check        # lint + typecheck + build
npm run env:check    # environment presence and safety check
npm run supabase:check # tables, bucket, and admin user check
```

## First local acceptance test

Check these routes:

```text
/
/work
/work/laras
/writing
/config
```

Then test:

- desktop and narrow mobile layout;
- mobile menu;
- `Ctrl/Cmd + K` command menu;
- project filtering and writing filtering;
- reduced-motion browser preference;
- keyboard focus and skip link;
- `/config` login after Supabase is connected.

## Clean reinstall

macOS/Linux:

```bash
rm -rf node_modules .next
npm ci
npm run check
```

PowerShell:

```powershell
Remove-Item node_modules,.next -Recurse -Force -ErrorAction SilentlyContinue
npm ci
npm run check
```
