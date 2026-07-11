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
  "createdAt" timestamptz not null default now()
);

create index if not exists "Project_sortOrder_idx" on public."Project"("sortOrder");
create index if not exists "ProjectMetric_projectId_idx" on public."ProjectMetric"("projectId", "sortOrder");
create index if not exists "ProjectMedia_projectId_idx" on public."ProjectMedia"("projectId", "sortOrder");
create index if not exists "Post_date_idx" on public."Post"(date desc);
create index if not exists "Revision_entity_idx" on public."Revision"("entityType", "entityId", "createdAt" desc);

alter table public."SiteSettings" enable row level security;
alter table public."Project" enable row level security;
alter table public."ProjectMetric" enable row level security;
alter table public."ProjectMedia" enable row level security;
alter table public."Post" enable row level security;
alter table public."Revision" enable row level security;
alter table public."GuestbookEntry" enable row level security;
-- No anon policies are required: all reads and writes happen server-side. The
-- service role key must never be exposed as NEXT_PUBLIC_*.
