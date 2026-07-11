-- Run after the latest supabase/schema.sql in the Supabase SQL Editor.
-- This migration is transactional, preserves existing project IDs, records
-- before-snapshots, adds the two owner-approved projects, and hides WirtzBot.
begin;

insert into public."Revision" (id, "entityType", "entityId", snapshot, "changedFields", before, after, "sourceAction", label, "createdAt")
select gen_random_uuid()::text, 'project', id, to_jsonb(project_row), '["featured","published","sortOrder","indexLabel"]'::jsonb,
       to_jsonb(project_row), null, 'production-project-priority-migration', 'Project priority migration', now()
from public."Project" project_row
where slug in ('laras', 'wirtzbot', 'jalajo-ecosystem', 'stickerinaja', 'jalabot');

insert into public."Revision" (id, "entityType", "entityId", snapshot, "changedFields", before, after, "sourceAction", label, "createdAt")
select gen_random_uuid()::text, 'settings', id, to_jsonb(settings_row), '["signals"]'::jsonb,
       to_jsonb(settings_row), null, 'production-project-priority-migration', 'Active project count update', now()
from public."SiteSettings" settings_row where id = 'main';

insert into public."Project" (
  id, slug, title, "indexLabel", summary, context, problem, constraints, architecture, decisions, outcome, learnings,
  role, year, status, stack, features, "repositoryUrl", "liveUrl", "coverUrl", featured, published, "sortOrder", "createdAt", "updatedAt"
) values (
  gen_random_uuid()::text,
  'kontrakpaham',
  'KontrakPaham',
  '01',
  'An Indonesian contract-analysis web application that accepts PDF, DOCX, or pasted text, identifies potentially harmful clauses, explains risk in plain language, and suggests actions before signing.',
  'Indonesian contracts can contain dense legal language that is difficult to evaluate quickly before a person signs or negotiates.',
  'Give users a fast way to surface potentially problematic clauses, understand the practical risk in ordinary language, and identify useful next steps without presenting the product as a substitute for professional legal advice.',
  'The product supports PDF, DOCX, and pasted text in Indonesian. Its public interface explicitly positions the result as legal education and must keep risk explanations understandable rather than burying them in technical language.',
  'The repository uses Next.js and React with TypeScript, Tailwind CSS, Shadcn UI, Prisma with libSQL, NextAuth.js, and an AI SDK for the analysis workflow.',
  'The interface leads with three concrete outputs: detected risk, a plain-language explanation, and an actionable suggestion. Format support is visible before upload so users understand what the analysis accepts.',
  'KontrakPaham is deployed as a live web application with an Indonesian contract upload and analysis flow.',
  'The current product direction keeps legal context, understandable explanation, and explicit limitations visible alongside AI-assisted analysis.',
  'Product design and full-stack engineering',
  '2026',
  'Live',
  '["Next.js","TypeScript","Tailwind CSS","Prisma","libSQL"]'::jsonb,
  '["PDF, DOCX, and text input","Risk detection","Plain-language explanations","Action suggestions","Indonesian contract support"]'::jsonb,
  'https://github.com/algojogacor/KontrakPaham',
  'https://kontrakpaham.aryariap.my.id',
  '/projects/kontrakpaham-cover.png',
  true, true, 1, now(), now()
) on conflict (slug) do update set
  title = excluded.title, "indexLabel" = excluded."indexLabel", summary = excluded.summary, context = excluded.context,
  problem = excluded.problem, constraints = excluded.constraints, architecture = excluded.architecture, decisions = excluded.decisions,
  outcome = excluded.outcome, learnings = excluded.learnings, role = excluded.role, year = excluded.year, status = excluded.status,
  stack = excluded.stack, features = excluded.features, "repositoryUrl" = excluded."repositoryUrl", "liveUrl" = excluded."liveUrl",
  "coverUrl" = excluded."coverUrl", featured = true, published = true, "sortOrder" = 1, "updatedAt" = now();

insert into public."Project" (
  id, slug, title, "indexLabel", summary, context, problem, constraints, architecture, decisions, outcome, learnings,
  role, year, status, stack, features, "repositoryUrl", "liveUrl", "coverUrl", featured, published, "sortOrder", "createdAt", "updatedAt"
) values (
  gen_random_uuid()::text,
  'griyalapor',
  'GriyaLapor',
  '02',
  'An internal daily financial-recording application for the family PPOB business, covering transactions, expenses, categories, reports, and recurring operational calculations.',
  'A family PPOB business needs a lightweight way to record daily activity and see income and expenditure across practical operating periods.',
  'Replace scattered manual calculations with one internal workflow for recording transactions and expenses, grouping them by category, and reviewing business reports.',
  'The application is an internal business tool. It must remain quick to use during daily operations and keep the main recording actions immediately accessible.',
  'The current product surface is organized around transactions, expenses, categories, reports, settings, CSV import, quick-entry actions, and an AI assistant.',
  'The dashboard puts daily recording first, then presents today, week, and month summaries for income and expenditure. CSV import supports existing operational data.',
  'GriyaLapor is deployed as a live internal web application for the family PPOB business.',
  'The current interface prioritizes rapid entry and visible operating summaries over a dense general-purpose accounting surface.',
  'Product design and full-stack engineering',
  '2026',
  'Internal use',
  '[]'::jsonb,
  '["Transaction recording","Expense recording","Daily, weekly, and monthly summaries","Categories and reports","CSV import","AI assistant"]'::jsonb,
  null,
  'https://griyalapor.aryariap.my.id',
  '/projects/griyalapor-cover.png',
  true, true, 2, now(), now()
) on conflict (slug) do update set
  title = excluded.title, "indexLabel" = excluded."indexLabel", summary = excluded.summary, context = excluded.context,
  problem = excluded.problem, constraints = excluded.constraints, architecture = excluded.architecture, decisions = excluded.decisions,
  outcome = excluded.outcome, learnings = excluded.learnings, role = excluded.role, year = excluded.year, status = excluded.status,
  stack = excluded.stack, features = excluded.features, "repositoryUrl" = excluded."repositoryUrl", "liveUrl" = excluded."liveUrl",
  "coverUrl" = excluded."coverUrl", featured = true, published = true, "sortOrder" = 2, "updatedAt" = now();

update public."Project" set "indexLabel" = '03', featured = true, published = true, "sortOrder" = 3, "updatedAt" = now() where slug = 'laras';
update public."Project" set "indexLabel" = '04', featured = false, published = false, "sortOrder" = 4, "updatedAt" = now() where slug = 'wirtzbot';
update public."Project" set "indexLabel" = '05', featured = false, "sortOrder" = 5, "updatedAt" = now() where slug = 'jalajo-ecosystem';
update public."Project" set "indexLabel" = '06', featured = false, "sortOrder" = 6, "updatedAt" = now() where slug = 'stickerinaja';
update public."Project" set "indexLabel" = '07', featured = false, "sortOrder" = 7, "updatedAt" = now() where slug = 'jalabot';

update public."SiteSettings"
set signals = jsonb_set(signals, '{0,value}', '"06"'::jsonb, false), "updatedAt" = now()
where id = 'main' and jsonb_typeof(signals) = 'array' and jsonb_array_length(signals) > 0;

delete from public."ProjectMetric" where "projectId" in (select id from public."Project" where slug in ('kontrakpaham', 'griyalapor'));

insert into public."ProjectMetric" (id, label, value, "sortOrder", "projectId")
select gen_random_uuid()::text, metric.label, metric.value, metric.sort_order, project.id
from public."Project" project
join (values
  ('kontrakpaham', 'Input formats', '3', 0),
  ('kontrakpaham', 'Primary language', 'Indonesian', 1)
) as metric(slug, label, value, sort_order) on metric.slug = project.slug;

commit;
