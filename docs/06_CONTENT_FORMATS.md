# 06 — Structured Content Formats in `/config`

Structured Site Settings fields use one record per line. The pipe character `|` separates fields. Commas separate arrays inside a field.

Avoid using the pipe character inside normal prose for these inputs.

## Experience

```text
role | organization | period
```

Example:

```text
Founder & Product Engineer | Laras | 2026—Present
Independent Developer | Personal and open-source products | 2024—Present
```

## Homepage signals

```text
value | label | detail
```

Example:

```text
5 | Integrated verticals | One verified profile powers documents, applications, interview prep, English practice, and essays.
3 | Competition placements | Verified national-level results with certificate evidence.
```

## Achievements

```text
title | event | organizer | result | date | description | certificate URL | preview image URL
```

Example:

```text
BEPRO 2025 | Biomedical Engineering Prime Competition | BEACON | 2nd Place | December 2025 | Short verified description. | /documents/kumpulan-sertifikat-arya.pdf | /certificates/bepro.webp
```

Both URLs may be left blank, but keep separators:

```text
Title | Event | Organizer | Result | Date | Description |  |
```

## Milestones

```text
period | title | description | comma-separated tags
```

Example:

```text
2026 | Built Laras | Designed a single-source-of-truth career readiness ecosystem. | Next.js, Supabase, Product Engineering
```

## Education

```text
year | institution | program | description | current yes/no
```

Example:

```text
2026—Present | Universitas Airlangga | Faculty of Law | Studying law while continuing product engineering work. | yes
```

Accepted true values are based on the form parser; use `yes` for clarity.

## Languages

```text
language | level
```

Example:

```text
Indonesian | Native
Javanese | Native / conversational
English | Working proficiency
```

## Skill categories

```text
category | comma-separated skills
```

Example:

```text
Product Engineering | Next.js, React, TypeScript, Product Architecture
AI & Automation | LLM integration, RAG, Prompt Systems
```

## Tool categories

```text
category | tool | detail
```

Example:

```text
Editor & Shell | Visual Studio Code | Primary editor for product development.
Infrastructure | Vercel | Next.js deployment and previews.
Infrastructure | Supabase | PostgreSQL, Auth, and Storage.
```

Multiple lines with the same category are grouped together.

## Currently building

```text
name | status | description | comma-separated tech
```

Example:

```text
Laras | Active development | Career and opportunity readiness ecosystem built around one verified profile. | Next.js, Supabase, Prisma
```

## Current focus

```text
label | detail
```

Example:

```text
Product | Strengthening Laras document generation and revision workflows.
Study | Preparing for the Faculty of Law at Universitas Airlangga.
```

## Current vibe/context

```text
label | detail
```

Example:

```text
Based in | Surabaya, Indonesia
Timezone | UTC+7 · WIB
```

## Project feedback/testimonials

```text
author | role | quote | visible yes/no
```

Only publish feedback that is real and approved.

Example hidden record:

```text
Name | Role | Exact approved quote. | no
```

## Project metrics

In project editor:

```text
label | value
```

Example:

```text
Product verticals | 5
Languages | ID + EN
Source of truth | 1 profile
```

## Project gallery

```text
url | alt text | caption
```

Example:

```text
https://.../projects/dashboard.webp | Laras dashboard showing integrated modules | The dashboard prioritizes modules using one shared profile.
```

Alt text is required for accessibility. Caption may be blank.

## Stack, features, current practice, and tags

These fields use one item per line unless their label says comma-separated.

Example stack:

```text
Next.js
TypeScript
Supabase
Prisma
```

## Writing body

Writing content supports Markdown/MDX. Prefer normal Markdown constructs:

```md
## Heading

Paragraph text.

- List item
- List item

`inline code`
```

Do not embed untrusted raw HTML.
