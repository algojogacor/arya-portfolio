# 04 — `/config` Dashboard Guide

## Login model

Open:

```text
http://localhost:3000/config
```

or the production equivalent.

The form asks only for the owner password. The server signs in using `CONFIG_ADMIN_EMAIL` and verifies that the resulting Supabase Auth UUID exactly equals `CONFIG_ADMIN_USER_ID`.

## If login fails

Check in this order:

1. `NEXT_PUBLIC_SUPABASE_URL` exists.
2. `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` exists.
3. `CONFIG_ADMIN_EMAIL` exactly matches the Auth user email.
4. `CONFIG_ADMIN_USER_ID` exactly matches the Auth UUID.
5. The Auth user is confirmed/active.
6. The entered password is correct.
7. Restart local dev server after changing `.env.local`.
8. Redeploy Vercel after changing production variables.

The login route rate-limits repeated failed attempts.

## Visual editor

After login, `/config/dashboard` opens the public website inside the owner editor. This is the actual same-origin route, so its layout, typography, responsive behavior, and current database content match the public result.

1. Select the homepage, a project case study, or a published note from **Page**.
2. Choose **Desktop**, **Tablet**, or **Mobile**.
3. Click any outlined text or image. Its real value appears in the property inspector.
4. Edit the property, URL, image, visibility, publication state, or entity controls. The preview re-renders from React draft state immediately.
5. Use **Undo**, **Redo**, field revert, item delete/reorder, entity duplicate/delete, or **Reset all**. These operations change only the draft until cloud save.
6. Select **Save changes**. The server validates the complete draft and calls one transaction-capable Supabase RPC. A failed validation, conflict, or database operation leaves the cloud state unchanged and preserves the local draft.

Links are disabled inside editing mode so a click cannot accidentally navigate away. `Ctrl/Cmd + S` saves, `Ctrl/Cmd + Z` undoes, and `Ctrl/Cmd + Shift + Z` redoes.

Unsaved drafts are copied to local storage after a short delay and restored only when their database version baseline still matches. The editor warns before leaving with unsaved cloud changes.

The visual save button is disabled when Supabase is not configured. Admin loaders never expose bundled fallback records as editable database records.

## Advanced management

The expandable sections below the canvas retain every capability of the previous dashboard:

- **All site settings** for media, URLs, SEO, visibility, and structured collections;
- **Case studies & homepage order** for project creation, complete chapters, metrics, gallery, publication, and reordering;
- **Writing & drafts** for Markdown/MDX, cover, tags, dates, and publication;
- **Moderation queue** for guestbook approval, rejection, and deletion;
- **Recent revisions** for restore operations.

Save an active visual draft before submitting an advanced form, because each is an independent revision-protected operation.

## Site settings

Open **All site settings** below the visual canvas. Settings remain grouped into collapsible sections.

### Identity & hero

Manage:

- full name;
- large hero title;
- eyebrow;
- hero statement and description;
- Sakura artwork URL or upload;
- location;
- timezone;
- contact email.

Hero uploads are stored in the `profile` folder.

### About & profile

Manage:

- profile image;
- about heading and biography;
- availability;
- current practice list;
- experience rows.

### Homepage signals

Manage high-level statistics and evidence displayed near the opening.

Use only defensible values. Do not add vanity numbers that cannot be explained.

### Achievements & certificates

Manage:

- competition/achievement title;
- event and organizer;
- result;
- date;
- description;
- certificate URL;
- preview image URL;
- all-certificates bundle URL.

### Journey, education, and languages

Manage milestone timeline, education history, and language levels.

### Skills & tools

Manage grouped skills and grouped tools. Keep categories concise and avoid duplicating the same technology across many groups unless the context differs.

### Now & currently building

Manage active products, current focus, current context/vibe, and the “last updated” label.

### Guestbook

Manage public guestbook visibility and section copy.

New entries appear in the moderation panel as `pending`. Use:

- **Approve** — publishes the entry;
- **Reject** — retains it privately but does not publish;
- **Delete** — removes it after creating a revision snapshot.

Never approve spam, private information, harassment, suspicious links, or claims you cannot stand behind.

### Project feedback

Each row has a visible yes/no flag. Keep unverified feedback hidden.

### Links, contact, and SEO

Manage:

- GitHub;
- LinkedIn;
- Instagram;
- resume;
- contact heading/body;
- SEO title and description.

After changing production domain, update `NEXT_PUBLIC_SITE_URL` as well.

## Projects

Use **Add project** or edit an existing entry.

Fields:

- title and optional slug;
- index label and sort order;
- short summary;
- role, year/period, status;
- context;
- problem;
- constraints;
- architecture;
- decisions;
- outcome;
- learnings;
- stack;
- features;
- metrics;
- cover;
- gallery;
- repository URL;
- live URL;
- featured state;
- published state.

### Project publishing rules

- `Published` controls public availability.
- `Featured on home` controls Selected Work.
- A project can be published but not featured; it will still appear in `/work`.
- Draft projects remain visible in `/config` only.
- Reordering the dashboard project list changes public order.

### Screenshots and gallery

Upload a cover and multiple gallery images through `/config`.

For best results:

- use real product screens;
- remove private user data;
- use consistent aspect ratios per project;
- provide meaningful alt text;
- add captions that explain what the visitor should notice;
- prefer optimized WebP/AVIF when possible;
- stay under 8 MB per image.

## Writing

Use **Add** in Notes.

Fields:

- title and optional slug;
- excerpt;
- Markdown/MDX body;
- date;
- reading time;
- category;
- cover image;
- tags;
- published state.

Published notes appear on the homepage and `/writing`. Draft notes remain private.

## Revision history

A snapshot is created before supported updates/deletions. Recent revisions are listed in the dashboard.

Use **Restore** carefully. A revision is an operational undo aid, not a replacement for database backups.

## Safe content workflow

1. Create or edit content.
2. Keep it draft/unfeatured while incomplete.
3. Preview the public route.
4. Check desktop and mobile.
5. Verify links, alt text, facts, and spelling.
6. Publish.
7. Feature only the strongest projects on the homepage.
