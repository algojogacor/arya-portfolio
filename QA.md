# QA Report — Laras Edition

## Automated checks

- `npm run lint` — passed
- `npx tsc --noEmit` — passed
- `npm run build` — passed
- All 21 Next.js routes generated successfully
- Build worker count limited to one for predictable low-memory CI and Vercel builds

## Runtime checks

- `/` — 200
- `/work/laras` — 200
- `/work/jalaagent` — 404 by design
- `/config` — 200 and protected by the configured Supabase owner session
- The production homepage contains Laras and contains no public JalaAgent copy

## Content verification

Verified bundled content includes:

- 7 retained project records; KontrakPaham, GriyaLapor, and Laras form the featured public sequence while WirtzBot is private
- 4 homepage signals
- 3 achievements with certificate links and preview images
- 6 milestones in chronological order
- 2 education records
- 3 languages
- 6 skill categories
- 3 current builds
- Now focus and context records
- 6 tool categories / 24 tools
- editable feedback records, hidden by default unless explicitly verified and enabled
- 4 articles, led by the Laras architecture note

## Interaction and accessibility verification

- Hero pointer motion is disabled on coarse pointers and under `prefers-reduced-motion`
- Sakura petal drift remains non-essential and reduced-motion aware
- Laras system motion explains the relationship between one profile and five verticals
- Chapter rail is keyboard reachable and hidden where screen width makes it intrusive
- Focus states are visible
- Disclosure elements remain keyboard accessible
- No visitor-facing accent switcher, typewriter, command palette, terminal widget, or autoplaying media

## Database migration protection

- The seed deletes retired JalaAgent project and article rows before inserting current fallback content
- Public reads also exclude the retired slug, so an older production database cannot leak it back onto the website
- Structured settings containing the retired name fall back to the current Laras content until resaved
