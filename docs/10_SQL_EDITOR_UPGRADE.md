# Supabase SQL Editor Upgrade

This upgrade enables atomic visual-editor saves and applies the owner-approved project order. It must be run manually because the application service-role key cannot create PostgreSQL functions or alter schema.

## Before running SQL

1. Open the correct Supabase project.
2. Take a database backup or export the current `SiteSettings`, `Project`, `ProjectMetric`, `ProjectMedia`, `Post`, and `Revision` tables.
3. Confirm no one is editing `/config` during the migration.

## Step 1: install the additive schema and editor RPC

Open **SQL Editor → New query**. Copy the complete contents of:

```text
supabase/schema.sql
```

Run it. The file is additive: it creates missing revision columns, indexes, helper functions, and the transaction-capable `save_portfolio_draft` RPC. It does not drop portfolio tables or production content.

## Step 2: apply project content and order

Open another query. Copy the complete contents of:

```text
supabase/project-priority-update.sql
```

Run it. The transaction:

- adds or updates KontrakPaham as project 01;
- adds or updates GriyaLapor as project 02;
- moves Laras to project 03;
- makes WirtzBot private/unpublished without deleting its record;
- keeps later projects in the archive and removes them from homepage featured work;
- adds the supplied cover-image paths;
- records before-snapshots for affected existing records;
- updates the active-project signal to 06.

If any statement fails, PostgreSQL rolls the entire project-order transaction back.

## Step 3: verify

Run this read-only query:

```sql
select slug, title, "indexLabel", featured, published, "sortOrder", "coverUrl"
from public."Project"
order by "sortOrder";

select routine_name
from information_schema.routines
where routine_schema = 'public'
  and routine_name = 'save_portfolio_draft';
```

Expected first three rows:

```text
kontrakpaham  01  featured  published
griyalapor    02  featured  published
laras         03  featured  published
```

`wirtzbot` should remain in the database with both `featured` and `published` set to false. The routine query must return `save_portfolio_draft`.

## Step 4: validate the application

From the project root:

```bash
npm run supabase:check
npm run build
```

Then log in to `/config`, edit one harmless draft field, confirm the live preview changes, save, refresh, and confirm persistence. Restore the test change afterward if it was only for verification.
