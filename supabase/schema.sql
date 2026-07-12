-- Run once in Supabase SQL Editor. Prisma schema remains the source-of-truth
-- representation; this SQL makes first-time Supabase setup possible without a
-- local Prisma engine.
create extension if not exists pgcrypto;

create table if not exists public."SiteSettings" (
  id text primary key default 'main',
  name text not null,
  "heroEyebrow" text not null,
  "heroTitle" text not null default 'ARYA',
  "heroStatement" text not null,
  "heroDescription" text not null,
  "heroArtworkUrl" text,
  location text not null,
  timezone text not null default 'UTC+7 · WIB',
  email text not null,
  "profileImageUrl" text,
  "profileSectionEyebrow" text not null default '02 / 人物誌',
  "profileSectionTitle" text not null default 'Profile, recognition, and trajectory',
  "profileSectionDescription" text not null default 'A complete view of the person behind the products: practice, education, competition results, and the path that connects them.',
  "profileKicker" text not null default 'Builder first · systems-minded · product-aware',
  "aboutTitle" text not null,
  "aboutBody" text not null,
  availability text not null,
  skills jsonb not null default '[]'::jsonb,
  experience jsonb not null default '[]'::jsonb,
  signals jsonb not null default '[]'::jsonb,
  achievements jsonb not null default '[]'::jsonb,
  milestones jsonb not null default '[]'::jsonb,
  education jsonb not null default '[]'::jsonb,
  languages jsonb not null default '[]'::jsonb,
  "skillCategories" jsonb not null default '[]'::jsonb,
  "labSectionEyebrow" text not null default '03 / 研究室',
  "labSectionTitle" text not null default 'Now, lab, and field notes',
  "labSectionDescription" text not null default 'Current builds, working habits, tools, and technical writing — the active layer behind the finished case studies.',
  "currentBuilding" jsonb not null default '[]'::jsonb,
  "nowFocus" jsonb not null default '[]'::jsonb,
  "nowVibe" jsonb not null default '[]'::jsonb,
  "toolCategories" jsonb not null default '[]'::jsonb,
  testimonials jsonb not null default '[]'::jsonb,
  "nowLastUpdated" text not null default 'June 2026',
  "certificateBundleUrl" text,
  "guestbookEnabled" boolean not null default true,
  "guestbookTitle" text not null default 'Leave a trace in the guestbook.',
  "guestbookBody" text not null default 'A short note, question, or observation is welcome. New entries are reviewed before they appear publicly.',
  "githubUrl" text,
  "linkedinUrl" text,
  "instagramUrl" text,
  "resumeUrl" text,
  "contactTitle" text not null,
  "contactBody" text not null,
  "seoTitle" text not null,
  "seoDescription" text not null,
  "updatedAt" timestamptz not null default now(),
  "createdAt" timestamptz not null default now()
);

-- Safe additive migrations for projects that ran an earlier version of this file.
alter table public."SiteSettings" add column if not exists "heroTitle" text not null default 'ARYA';
alter table public."SiteSettings" add column if not exists "heroArtworkUrl" text;
alter table public."SiteSettings" add column if not exists "profileSectionEyebrow" text not null default '02 / 人物誌';
alter table public."SiteSettings" add column if not exists "profileSectionTitle" text not null default 'Profile, recognition, and trajectory';
alter table public."SiteSettings" add column if not exists "profileSectionDescription" text not null default 'A complete view of the person behind the products: practice, education, competition results, and the path that connects them.';
alter table public."SiteSettings" add column if not exists "profileKicker" text not null default 'Builder first · systems-minded · product-aware';

alter table public."SiteSettings" add column if not exists "guestbookEnabled" boolean not null default true;
alter table public."SiteSettings" add column if not exists "guestbookTitle" text not null default 'Leave a trace in the guestbook.';
alter table public."SiteSettings" add column if not exists "guestbookBody" text not null default 'A short note, question, or observation is welcome. New entries are reviewed before they appear publicly.';
alter table public."SiteSettings" add column if not exists timezone text not null default 'UTC+7 · WIB';
alter table public."SiteSettings" add column if not exists signals jsonb not null default '[]'::jsonb;
alter table public."SiteSettings" add column if not exists achievements jsonb not null default '[]'::jsonb;
alter table public."SiteSettings" add column if not exists milestones jsonb not null default '[]'::jsonb;
alter table public."SiteSettings" add column if not exists education jsonb not null default '[]'::jsonb;
alter table public."SiteSettings" add column if not exists languages jsonb not null default '[]'::jsonb;
alter table public."SiteSettings" add column if not exists "skillCategories" jsonb not null default '[]'::jsonb;
alter table public."SiteSettings" add column if not exists "labSectionEyebrow" text not null default '03 / 研究室';
alter table public."SiteSettings" add column if not exists "labSectionTitle" text not null default 'Now, lab, and field notes';
alter table public."SiteSettings" add column if not exists "labSectionDescription" text not null default 'Current builds, working habits, tools, and technical writing — the active layer behind the finished case studies.';
alter table public."SiteSettings" add column if not exists "currentBuilding" jsonb not null default '[]'::jsonb;
alter table public."SiteSettings" add column if not exists "nowFocus" jsonb not null default '[]'::jsonb;
alter table public."SiteSettings" add column if not exists "nowVibe" jsonb not null default '[]'::jsonb;
alter table public."SiteSettings" add column if not exists "toolCategories" jsonb not null default '[]'::jsonb;
alter table public."SiteSettings" add column if not exists testimonials jsonb not null default '[]'::jsonb;
alter table public."SiteSettings" add column if not exists "nowLastUpdated" text not null default 'June 2026';
alter table public."SiteSettings" add column if not exists "certificateBundleUrl" text;

create table if not exists public."Project" (
  id text primary key,
  slug text not null unique,
  title text not null,
  "indexLabel" text not null,
  summary text not null,
  context text not null,
  problem text not null,
  constraints text not null,
  architecture text not null,
  decisions text not null,
  outcome text not null,
  learnings text not null,
  role text not null,
  year text not null,
  status text not null,
  stack jsonb not null default '[]'::jsonb,
  features jsonb not null default '[]'::jsonb,
  "repositoryUrl" text,
  "liveUrl" text,
  "coverUrl" text,
  featured boolean not null default false,
  published boolean not null default false,
  "sortOrder" integer not null default 0,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now()
);

create table if not exists public."ProjectMetric" (
  id text primary key,
  label text not null,
  value text not null,
  "sortOrder" integer not null default 0,
  "projectId" text not null references public."Project"(id) on delete cascade
);

create table if not exists public."ProjectMedia" (
  id text primary key,
  url text not null,
  alt text not null,
  caption text,
  "sortOrder" integer not null default 0,
  "projectId" text not null references public."Project"(id) on delete cascade
);

create table if not exists public."Post" (
  id text primary key,
  slug text not null unique,
  title text not null,
  excerpt text not null,
  content text not null,
  date timestamptz not null,
  "readingTime" text not null,
  category text not null,
  tags jsonb not null default '[]'::jsonb,
  "coverUrl" text,
  published boolean not null default false,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now()
);


create table if not exists public."GuestbookEntry" (
  id text primary key,
  name text not null,
  message text not null,
  website text,
  status text not null default 'pending',
  "ipHash" text,
  "userAgent" text,
  "approvedAt" timestamptz,
  "createdAt" timestamptz not null default now(),
  "updatedAt" timestamptz not null default now(),
  constraint "GuestbookEntry_status_check" check (status in ('pending','approved','rejected'))
);

create index if not exists "GuestbookEntry_status_createdAt_idx" on public."GuestbookEntry"(status, "createdAt" desc);
create index if not exists "GuestbookEntry_ipHash_createdAt_idx" on public."GuestbookEntry"("ipHash", "createdAt" desc);

create table if not exists public."Revision" (
  id text primary key,
  "entityType" text not null,
  "entityId" text not null,
  snapshot jsonb not null,
  "actorId" text,
  "changedFields" jsonb not null default '[]'::jsonb,
  before jsonb,
  after jsonb,
  "sourceAction" text not null default 'legacy',
  label text,
  "requestId" text,
  "createdAt" timestamptz not null default now()
);

alter table public."Revision" add column if not exists "actorId" text;
alter table public."Revision" add column if not exists "changedFields" jsonb not null default '[]'::jsonb;
alter table public."Revision" add column if not exists before jsonb;
alter table public."Revision" add column if not exists after jsonb;
alter table public."Revision" add column if not exists "sourceAction" text not null default 'legacy';
alter table public."Revision" add column if not exists label text;
alter table public."Revision" add column if not exists "requestId" text;

create index if not exists "Project_sortOrder_idx" on public."Project"("sortOrder");
create index if not exists "ProjectMetric_projectId_idx" on public."ProjectMetric"("projectId", "sortOrder");
create index if not exists "ProjectMedia_projectId_idx" on public."ProjectMedia"("projectId", "sortOrder");
create index if not exists "Post_date_idx" on public."Post"(date desc);
create index if not exists "Revision_entity_idx" on public."Revision"("entityType", "entityId", "createdAt" desc);
create index if not exists "Revision_request_idx" on public."Revision"("requestId");

create or replace function public.jsonb_changed_keys(before_value jsonb, after_value jsonb)
returns jsonb
language sql
immutable
as $$
  select coalesce(jsonb_agg(key order by key), '[]'::jsonb)
  from (
    select key from jsonb_object_keys(coalesce(before_value, '{}'::jsonb) || coalesce(after_value, '{}'::jsonb)) as keys(key)
    where before_value -> key is distinct from after_value -> key
  ) changed;
$$;

create or replace function public.save_portfolio_draft(p_payload jsonb, p_actor_id text, p_request_id text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  settings_json jsonb;
  project_json jsonb;
  post_json jsonb;
  base_json jsonb;
  before_json jsonb;
  after_json jsonb;
  current_metrics jsonb;
  current_media jsonb;
  expected_updated_at text;
  now_value timestamptz := now();
  current_settings public."SiteSettings"%rowtype;
  current_project public."Project"%rowtype;
  current_post public."Post"%rowtype;
  metric_json jsonb;
  media_json jsonb;
  item_index integer;
  changed boolean;
begin
  if p_payload is null or p_payload->'draft' is null or p_payload->'baseline' is null then
    raise exception 'EDITOR_VALIDATION:missing payload' using errcode = '22023';
  end if;

  settings_json := p_payload->'draft'->'settings';
  select * into current_settings from public."SiteSettings" where id = 'main' for update;
  if not found then raise exception 'EDITOR_VALIDATION:SiteSettings/main missing' using errcode = '22023'; end if;
  expected_updated_at := p_payload->'baseline'->>'settingsUpdatedAt';
  if expected_updated_at is null or current_settings."updatedAt" <> expected_updated_at::timestamptz then
    raise exception 'EDITOR_CONFLICT:settings' using errcode = '40001';
  end if;
  before_json := to_jsonb(current_settings) - array['id','createdAt','updatedAt'];
  after_json := settings_json - 'updatedAt';
  if before_json is distinct from after_json then
    insert into public."Revision" (id, "entityType", "entityId", snapshot, "actorId", "changedFields", before, after, "sourceAction", label, "requestId", "createdAt")
    values (gen_random_uuid()::text, 'settings', 'main', to_jsonb(current_settings), p_actor_id, public.jsonb_changed_keys(before_json, after_json), before_json, after_json, 'visual-editor-save', 'Visual editor settings save', p_request_id, now_value);
    update public."SiteSettings" set
      name = settings_json->>'name', "heroEyebrow" = settings_json->>'heroEyebrow', "heroTitle" = settings_json->>'heroTitle',
      "heroStatement" = settings_json->>'heroStatement', "heroDescription" = settings_json->>'heroDescription', "heroArtworkUrl" = nullif(settings_json->>'heroArtworkUrl',''),
      location = settings_json->>'location', timezone = settings_json->>'timezone', email = settings_json->>'email', "profileImageUrl" = nullif(settings_json->>'profileImageUrl',''),
      "profileSectionEyebrow" = settings_json->>'profileSectionEyebrow', "profileSectionTitle" = settings_json->>'profileSectionTitle', "profileSectionDescription" = settings_json->>'profileSectionDescription', "profileKicker" = settings_json->>'profileKicker',
      "aboutTitle" = settings_json->>'aboutTitle', "aboutBody" = settings_json->>'aboutBody', availability = settings_json->>'availability', skills = settings_json->'skills',
      experience = settings_json->'experience', signals = settings_json->'signals', achievements = settings_json->'achievements', milestones = settings_json->'milestones',
      education = settings_json->'education', languages = settings_json->'languages', "skillCategories" = settings_json->'skillCategories', "labSectionEyebrow" = settings_json->>'labSectionEyebrow', "labSectionTitle" = settings_json->>'labSectionTitle', "labSectionDescription" = settings_json->>'labSectionDescription', "currentBuilding" = settings_json->'currentBuilding',
      "nowFocus" = settings_json->'nowFocus', "nowVibe" = settings_json->'nowVibe', "toolCategories" = settings_json->'toolCategories', testimonials = settings_json->'testimonials',
      "nowLastUpdated" = settings_json->>'nowLastUpdated', "certificateBundleUrl" = nullif(settings_json->>'certificateBundleUrl',''), "guestbookEnabled" = (settings_json->>'guestbookEnabled')::boolean,
      "guestbookTitle" = settings_json->>'guestbookTitle', "guestbookBody" = settings_json->>'guestbookBody', "githubUrl" = nullif(settings_json->>'githubUrl',''),
      "linkedinUrl" = nullif(settings_json->>'linkedinUrl',''), "instagramUrl" = nullif(settings_json->>'instagramUrl',''), "resumeUrl" = nullif(settings_json->>'resumeUrl',''),
      "contactTitle" = settings_json->>'contactTitle', "contactBody" = settings_json->>'contactBody', "seoTitle" = settings_json->>'seoTitle', "seoDescription" = settings_json->>'seoDescription',
      "updatedAt" = now_value
    where id = 'main';
  end if;

  for base_json in select value from jsonb_array_elements(p_payload->'baseline'->'projects') loop
    if not exists (select 1 from jsonb_array_elements(p_payload->'draft'->'projects') item where item->>'id' = base_json->>'id') then
      select * into current_project from public."Project" where id = base_json->>'id' for update;
      if not found or current_project."updatedAt" <> (base_json->>'updatedAt')::timestamptz then raise exception 'EDITOR_CONFLICT:project:%', base_json->>'id' using errcode = '40001'; end if;
      select coalesce(jsonb_agg(jsonb_build_object('label', label, 'value', value) order by "sortOrder"), '[]'::jsonb) into current_metrics from public."ProjectMetric" where "projectId" = current_project.id;
      select coalesce(jsonb_agg(jsonb_build_object('url', url, 'alt', alt, 'caption', caption) order by "sortOrder"), '[]'::jsonb) into current_media from public."ProjectMedia" where "projectId" = current_project.id;
      before_json := jsonb_build_object('project', to_jsonb(current_project), 'metrics', current_metrics, 'media', current_media);
      insert into public."Revision" (id, "entityType", "entityId", snapshot, "actorId", "changedFields", before, after, "sourceAction", label, "requestId", "createdAt")
      values (gen_random_uuid()::text, 'project', current_project.id, before_json, p_actor_id, '["deleted"]'::jsonb, before_json, null, 'visual-editor-delete', 'Delete project', p_request_id, now_value);
      delete from public."Project" where id = current_project.id;
    end if;
  end loop;

  for project_json in select value from jsonb_array_elements(p_payload->'draft'->'projects') loop
    expected_updated_at := null;
    select item->>'updatedAt' into expected_updated_at from jsonb_array_elements(p_payload->'baseline'->'projects') item where item->>'id' = project_json->>'id';
    select * into current_project from public."Project" where id = project_json->>'id' for update;
    if found then
      if expected_updated_at is null or current_project."updatedAt" <> expected_updated_at::timestamptz then raise exception 'EDITOR_CONFLICT:project:%', project_json->>'id' using errcode = '40001'; end if;
      select coalesce(jsonb_agg(jsonb_build_object('label', label, 'value', value) order by "sortOrder"), '[]'::jsonb) into current_metrics from public."ProjectMetric" where "projectId" = current_project.id;
      select coalesce(jsonb_agg(jsonb_build_object('url', url, 'alt', alt, 'caption', caption) order by "sortOrder"), '[]'::jsonb) into current_media from public."ProjectMedia" where "projectId" = current_project.id;
      before_json := (to_jsonb(current_project) - array['createdAt','updatedAt']) || jsonb_build_object('metrics', current_metrics, 'media', current_media);
      after_json := project_json - 'updatedAt';
      changed := before_json is distinct from after_json;
      if changed then
        insert into public."Revision" (id, "entityType", "entityId", snapshot, "actorId", "changedFields", before, after, "sourceAction", label, "requestId", "createdAt")
        values (gen_random_uuid()::text, 'project', current_project.id, jsonb_build_object('project', to_jsonb(current_project), 'metrics', current_metrics, 'media', current_media), p_actor_id, public.jsonb_changed_keys(before_json, after_json), before_json, after_json, 'visual-editor-save', 'Visual editor project save', p_request_id, now_value);
      end if;
    else
      if expected_updated_at is not null then raise exception 'EDITOR_CONFLICT:project:%', project_json->>'id' using errcode = '40001'; end if;
      changed := true;
      insert into public."Project" (id, slug, title, "indexLabel", summary, context, problem, constraints, architecture, decisions, outcome, learnings, role, year, status, stack, features, "repositoryUrl", "liveUrl", "coverUrl", featured, published, "sortOrder", "createdAt", "updatedAt")
      values (project_json->>'id', project_json->>'slug', project_json->>'title', project_json->>'indexLabel', project_json->>'summary', project_json->>'context', project_json->>'problem', project_json->>'constraints', project_json->>'architecture', project_json->>'decisions', project_json->>'outcome', project_json->>'learnings', project_json->>'role', project_json->>'year', project_json->>'status', project_json->'stack', project_json->'features', nullif(project_json->>'repositoryUrl',''), nullif(project_json->>'liveUrl',''), nullif(project_json->>'coverUrl',''), (project_json->>'featured')::boolean, (project_json->>'published')::boolean, (project_json->>'sortOrder')::integer, now_value, now_value);
      insert into public."Revision" (id, "entityType", "entityId", snapshot, "actorId", "changedFields", before, after, "sourceAction", label, "requestId", "createdAt")
      values (gen_random_uuid()::text, 'project', project_json->>'id', '{}'::jsonb, p_actor_id, '["created"]'::jsonb, null, project_json, 'visual-editor-create', 'Create project', p_request_id, now_value);
    end if;
    if changed then
      update public."Project" set slug = project_json->>'slug', title = project_json->>'title', "indexLabel" = project_json->>'indexLabel', summary = project_json->>'summary', context = project_json->>'context', problem = project_json->>'problem', constraints = project_json->>'constraints', architecture = project_json->>'architecture', decisions = project_json->>'decisions', outcome = project_json->>'outcome', learnings = project_json->>'learnings', role = project_json->>'role', year = project_json->>'year', status = project_json->>'status', stack = project_json->'stack', features = project_json->'features', "repositoryUrl" = nullif(project_json->>'repositoryUrl',''), "liveUrl" = nullif(project_json->>'liveUrl',''), "coverUrl" = nullif(project_json->>'coverUrl',''), featured = (project_json->>'featured')::boolean, published = (project_json->>'published')::boolean, "sortOrder" = (project_json->>'sortOrder')::integer, "updatedAt" = now_value where id = project_json->>'id';
      delete from public."ProjectMetric" where "projectId" = project_json->>'id';
      for metric_json, item_index in select value, (ordinality - 1)::integer from jsonb_array_elements(project_json->'metrics') with ordinality loop insert into public."ProjectMetric" (id, label, value, "sortOrder", "projectId") values (gen_random_uuid()::text, metric_json->>'label', metric_json->>'value', item_index, project_json->>'id'); end loop;
      delete from public."ProjectMedia" where "projectId" = project_json->>'id';
      for media_json, item_index in select value, (ordinality - 1)::integer from jsonb_array_elements(project_json->'media') with ordinality loop insert into public."ProjectMedia" (id, url, alt, caption, "sortOrder", "projectId") values (gen_random_uuid()::text, media_json->>'url', media_json->>'alt', nullif(media_json->>'caption',''), item_index, project_json->>'id'); end loop;
    end if;
  end loop;

  for base_json in select value from jsonb_array_elements(p_payload->'baseline'->'posts') loop
    if not exists (select 1 from jsonb_array_elements(p_payload->'draft'->'posts') item where item->>'id' = base_json->>'id') then
      select * into current_post from public."Post" where id = base_json->>'id' for update;
      if not found or current_post."updatedAt" <> (base_json->>'updatedAt')::timestamptz then raise exception 'EDITOR_CONFLICT:post:%', base_json->>'id' using errcode = '40001'; end if;
      before_json := to_jsonb(current_post);
      insert into public."Revision" (id, "entityType", "entityId", snapshot, "actorId", "changedFields", before, after, "sourceAction", label, "requestId", "createdAt") values (gen_random_uuid()::text, 'post', current_post.id, before_json, p_actor_id, '["deleted"]'::jsonb, before_json, null, 'visual-editor-delete', 'Delete post', p_request_id, now_value);
      delete from public."Post" where id = current_post.id;
    end if;
  end loop;

  for post_json in select value from jsonb_array_elements(p_payload->'draft'->'posts') loop
    expected_updated_at := null;
    select item->>'updatedAt' into expected_updated_at from jsonb_array_elements(p_payload->'baseline'->'posts') item where item->>'id' = post_json->>'id';
    select * into current_post from public."Post" where id = post_json->>'id' for update;
    if found then
      if expected_updated_at is null or current_post."updatedAt" <> expected_updated_at::timestamptz then raise exception 'EDITOR_CONFLICT:post:%', post_json->>'id' using errcode = '40001'; end if;
      before_json := to_jsonb(current_post) - array['createdAt','updatedAt'];
      after_json := post_json - 'updatedAt';
      changed := before_json is distinct from after_json;
      if changed then insert into public."Revision" (id, "entityType", "entityId", snapshot, "actorId", "changedFields", before, after, "sourceAction", label, "requestId", "createdAt") values (gen_random_uuid()::text, 'post', current_post.id, to_jsonb(current_post), p_actor_id, public.jsonb_changed_keys(before_json, after_json), before_json, after_json, 'visual-editor-save', 'Visual editor post save', p_request_id, now_value); end if;
    else
      if expected_updated_at is not null then raise exception 'EDITOR_CONFLICT:post:%', post_json->>'id' using errcode = '40001'; end if;
      changed := true;
      insert into public."Post" (id, slug, title, excerpt, content, date, "readingTime", category, tags, "coverUrl", published, "createdAt", "updatedAt") values (post_json->>'id', post_json->>'slug', post_json->>'title', post_json->>'excerpt', post_json->>'content', (post_json->>'date')::date + time '12:00', post_json->>'readingTime', post_json->>'category', post_json->'tags', nullif(post_json->>'coverUrl',''), (post_json->>'published')::boolean, now_value, now_value);
      insert into public."Revision" (id, "entityType", "entityId", snapshot, "actorId", "changedFields", before, after, "sourceAction", label, "requestId", "createdAt") values (gen_random_uuid()::text, 'post', post_json->>'id', '{}'::jsonb, p_actor_id, '["created"]'::jsonb, null, post_json, 'visual-editor-create', 'Create post', p_request_id, now_value);
    end if;
    if changed then update public."Post" set slug = post_json->>'slug', title = post_json->>'title', excerpt = post_json->>'excerpt', content = post_json->>'content', date = (post_json->>'date')::date + time '12:00', "readingTime" = post_json->>'readingTime', category = post_json->>'category', tags = post_json->'tags', "coverUrl" = nullif(post_json->>'coverUrl',''), published = (post_json->>'published')::boolean, "updatedAt" = now_value where id = post_json->>'id'; end if;
  end loop;

  return jsonb_build_object('requestId', p_request_id, 'savedAt', now_value);
end;
$$;

revoke all on function public.save_portfolio_draft(jsonb, text, text) from public;
grant execute on function public.save_portfolio_draft(jsonb, text, text) to service_role;
notify pgrst, 'reload schema';

alter table public."SiteSettings" enable row level security;
alter table public."Project" enable row level security;
alter table public."ProjectMetric" enable row level security;
alter table public."ProjectMedia" enable row level security;
alter table public."Post" enable row level security;
alter table public."Revision" enable row level security;
alter table public."GuestbookEntry" enable row level security;
-- No anon policies are required: all reads and writes happen server-side. The
-- service role key must never be exposed as NEXT_PUBLIC_*.
