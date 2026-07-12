import { z } from "zod";

const short = z.string().trim().max(240);
const required = z.string().trim().min(1).max(500);
const prose = z.string().trim().max(50_000);
const optionalText = z.union([z.string().trim().max(2_000), z.null()]).optional();
const assetValue = z.string().trim().max(2_000).refine((value) => !value || value.startsWith("/") || value.startsWith("https://") || value.startsWith("http://"), "Must be an absolute URL or a site-relative path.");
const asset = z.union([assetValue, z.null()]).optional();
const updatedAt = z.string().max(80).optional();
const stringList = z.array(short).max(200);

const ExperienceSchema = z.object({ role: required, organization: required, period: short });
const SignalSchema = z.object({ value: required, label: required, detail: prose });
const AchievementSchema = z.object({ title: required, event: short, organizer: short, result: required, date: short, description: prose, certificateUrl: asset, imageUrl: asset });
const MilestoneSchema = z.object({ period: required, title: required, description: prose, tags: stringList });
const EducationSchema = z.object({ year: required, title: required, subtitle: short, description: prose, current: z.boolean() });
const LanguageSchema = z.object({ name: required, level: required });
const SkillCategorySchema = z.object({ title: required, skills: stringList });
const BuildingSchema = z.object({ name: required, description: prose, status: short, tech: stringList });
const NowSchema = z.object({ label: required, detail: prose });
const ToolSchema = z.object({ name: required, detail: prose });
const ToolCategorySchema = z.object({ title: required, tools: z.array(ToolSchema).max(100) });
const TestimonialSchema = z.object({ quote: prose, author: required, role: short, visible: z.boolean() });

export const SiteSettingsSchema = z.object({
  name: required,
  heroEyebrow: short,
  heroTitle: required,
  heroStatement: prose,
  heroDescription: prose,
  heroArtworkUrl: asset,
  location: short,
  timezone: short,
  email: z.email().max(320),
  profileImageUrl: asset,
  profileSectionEyebrow: short,
  profileSectionTitle: required,
  profileSectionDescription: prose,
  profileKicker: short,
  aboutTitle: required,
  aboutBody: prose,
  availability: prose,
  skills: stringList,
  experience: z.array(ExperienceSchema).max(100),
  signals: z.array(SignalSchema).max(50),
  achievements: z.array(AchievementSchema).max(100),
  milestones: z.array(MilestoneSchema).max(100),
  education: z.array(EducationSchema).max(100),
  languages: z.array(LanguageSchema).max(50),
  skillCategories: z.array(SkillCategorySchema).max(50),
  labSectionEyebrow: short,
  labSectionTitle: required,
  labSectionDescription: prose,
  currentBuilding: z.array(BuildingSchema).max(100),
  nowFocus: z.array(NowSchema).max(100),
  nowVibe: z.array(NowSchema).max(100),
  toolCategories: z.array(ToolCategorySchema).max(50),
  testimonials: z.array(TestimonialSchema).max(100),
  nowLastUpdated: short,
  certificateBundleUrl: asset,
  guestbookEnabled: z.boolean(),
  guestbookTitle: required,
  guestbookBody: prose,
  githubUrl: optionalText,
  linkedinUrl: optionalText,
  instagramUrl: optionalText,
  resumeUrl: asset,
  contactTitle: required,
  contactBody: prose,
  seoTitle: required,
  seoDescription: prose,
  updatedAt,
});

const MetricSchema = z.object({ label: required, value: required });
const ProjectMediaSchema = z.object({ url: assetValue.min(1), alt: required, caption: optionalText });

export const ProjectSchema = z.object({
  id: required,
  slug: z.string().trim().min(1).max(90).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).refine((slug) => slug !== "jalaagent", "Retired slug is not allowed."),
  title: required,
  indexLabel: short,
  summary: prose,
  context: prose,
  problem: prose,
  constraints: prose,
  architecture: prose,
  decisions: prose,
  outcome: prose,
  learnings: prose,
  role: short,
  year: short,
  status: short,
  stack: stringList,
  features: stringList,
  metrics: z.array(MetricSchema).max(100),
  media: z.array(ProjectMediaSchema).max(100),
  repositoryUrl: optionalText,
  liveUrl: optionalText,
  coverUrl: asset,
  featured: z.boolean(),
  published: z.boolean(),
  sortOrder: z.number().int().min(-1_000).max(100_000),
  updatedAt,
});

export const PostSchema = z.object({
  id: required,
  slug: z.string().trim().min(1).max(90).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).refine((slug) => slug !== "building-jalaagent-from-scratch", "Retired slug is not allowed."),
  title: required,
  excerpt: prose,
  content: z.string().max(250_000),
  date: z.iso.date(),
  readingTime: short,
  category: short,
  tags: stringList,
  coverUrl: asset,
  published: z.boolean(),
  updatedAt,
});

export const PortfolioDraftSchema = z.object({
  settings: SiteSettingsSchema,
  projects: z.array(ProjectSchema).max(200),
  posts: z.array(PostSchema).max(500),
});

export const BaselineSchema = z.object({
  settingsUpdatedAt: z.string().max(80),
  projects: z.array(z.object({ id: required, updatedAt: z.string().max(80) })).max(200),
  posts: z.array(z.object({ id: required, updatedAt: z.string().max(80) })).max(500),
});

export type ValidationIssue = { path: string; message: string };

export function validationIssues(error: z.ZodError): ValidationIssue[] {
  return error.issues.map((issue) => ({ path: issue.path.join("."), message: issue.message }));
}
