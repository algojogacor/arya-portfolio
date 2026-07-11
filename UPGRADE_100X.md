# Upgrade notes — discovery and guestbook pass

For an existing Supabase deployment:

1. Pull or unzip the new source.
2. Run the complete `supabase/schema.sql` again in Supabase SQL Editor. It uses additive `IF NOT EXISTS` migrations for the guestbook settings and table.
3. Add `GUESTBOOK_HASH_SALT` to `.env.local` and Vercel. Use a long random value and never expose it with a `NEXT_PUBLIC_` prefix.
4. Deploy.
5. Open `/config`, confirm Guestbook is enabled, and edit its title/body if needed.
6. New entries appear in **Guestbook moderation** as Pending. Approve only entries you want public.

No existing project, note, achievement, or media rows are deleted by this upgrade.
