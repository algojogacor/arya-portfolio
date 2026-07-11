# 08 — Release Checklist

## Content integrity

- [ ] Featured order is KontrakPaham, GriyaLapor, then Laras; WirtzBot remains private.
- [ ] No JalaAgent content or route has returned.
- [ ] No fabricated screenshots, testimonials, metrics, achievements, dates, or outcomes.
- [ ] New projects and writing are editable through `/config`.
- [ ] Achievement and certificate links are correct.
- [ ] Social, email, resume, repository, and live URLs work.
- [ ] Draft content is not accidentally published.
- [ ] Homepage contains only the strongest featured projects.

## Database and security

- [ ] Production backup exists before schema or bulk changes.
- [ ] `supabase/schema.sql` changes are additive and reviewed.
- [ ] `prisma/schema.prisma` matches intended schema.
- [ ] RLS remains enabled.
- [ ] No broad anon policies were added without architectural approval.
- [ ] Secret/service-role key is server-only.
- [ ] `.env.local` is ignored and absent from ZIP/repository.
- [ ] `FORCE_SEED` is false or unset.
- [ ] Guestbook moderation remains required.
- [ ] Upload validation remains server-side.

## Automated checks

```bash
npm ci
npm run lint
npm run typecheck
npm run build
```

With credentials:

```bash
npm run env:check
npm run supabase:check
```

- [ ] All commands pass.

## Route smoke tests

- [ ] `/`
- [ ] `/work`
- [ ] `/work/laras`
- [ ] another project case study
- [ ] `/writing`
- [ ] one article
- [ ] `/config`
- [ ] `/feed.xml`
- [ ] `/feed.json`
- [ ] `/sitemap.xml`
- [ ] `/robots.txt`
- [ ] `/manifest.webmanifest`
- [ ] unknown route shows custom 404

## Functional tests

- [ ] `/config` login and logout.
- [ ] Settings save and public refresh.
- [ ] Project create/edit/draft/publish/feature/reorder.
- [ ] Writing create/edit/draft/publish.
- [ ] Cover and gallery upload.
- [ ] Guestbook submit creates pending entry.
- [ ] Approve publishes guestbook entry.
- [ ] Reject hides guestbook entry.
- [ ] Revision restore works for a test change.
- [ ] Command menu opens with `Ctrl/Cmd + K` and keyboard selection works.
- [ ] Project and writing search/filter work.

## Responsive and accessibility tests

- [ ] 320 px narrow mobile.
- [ ] 390 px mobile.
- [ ] tablet portrait and landscape.
- [ ] laptop.
- [ ] 1440 px desktop.
- [ ] wide desktop.
- [ ] touch interaction.
- [ ] keyboard-only navigation.
- [ ] visible focus states.
- [ ] skip link.
- [ ] reduced-motion mode.
- [ ] readable contrast.
- [ ] images have useful alt text.
- [ ] no horizontal overflow.

## Production checks

- [ ] Vercel Production variables are complete.
- [ ] Preview deployments do not mutate production unintentionally.
- [ ] `NEXT_PUBLIC_SITE_URL` matches final HTTPS domain.
- [ ] custom domain and certificate are valid.
- [ ] social preview image works.
- [ ] no repeated server errors in logs.
- [ ] guestbook and uploads work in production.
- [ ] final ZIP excludes `node_modules`, `.next`, `.env.local`, build caches, and secrets.
