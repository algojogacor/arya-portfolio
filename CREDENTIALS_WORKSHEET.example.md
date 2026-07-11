# Credentials Worksheet — Example Only

Do not place real secrets in this file if it will be committed, uploaded publicly, or shared in chat.

## Safe identifiers

```text
Supabase project URL: https://________________.supabase.co
Storage bucket: portfolio-media
Admin email: ________________________________
Admin Auth UUID: ____________________________
Production site URL: https://________________
```

## Private values — store only in `.env.local` and Vercel

```text
Supabase publishable key: ____________________
Supabase secret/service-role key: ____________
Guestbook hash salt: _________________________
Optional database password/URLs: ____________
Admin password: never put in environment file; managed by Supabase Auth
```

## Setup status

```text
[ ] Supabase project created
[ ] Owner user created and confirmed
[ ] supabase/schema.sql executed
[ ] .env.local completed
[ ] npm run env:check passed
[ ] npm run db:seed passed
[ ] npm run supabase:check passed
[ ] /config login passed
[ ] npm run check passed
[ ] Vercel variables added
[ ] Production smoke test passed
```
