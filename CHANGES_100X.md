# 100× interaction and completeness pass

## Added

- Moderated public guestbook with pending/approved/rejected states.
- Server-side validation, honeypot protection, submission timing checks, hashed-IP rate limiting, and optional website links.
- Guestbook moderation inside `/config`, including approve, reject, delete, and revision restore.
- Configurable guestbook visibility, title, and introduction.
- `Ctrl/Cmd + K` command navigation for sections, projects, writing, email, and social links.
- Searchable `/work` archive with status filters.
- Searchable `/writing` archive with category filters.
- Rich Connect footer available on every public route.
- Custom loading state, custom 404, skip navigation, and improved focus states.
- Canonical metadata for home, archives, projects, and notes.
- SoftwareApplication JSON-LD for case studies and BlogPosting JSON-LD for notes.
- Web app manifest.
- `npm run typecheck` and `npm run check` scripts.

## Refined

- Main navigation now exposes Writing and Guestbook without making the header visually noisy.
- Selected Work and Writing sections link to their complete archives.
- Responsive behavior for command navigation, archives, guestbook, and footer.
- Graceful guestbook offline state before Supabase is configured.
