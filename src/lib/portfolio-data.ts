export type Metric = { label: string; value: string };
export type ProjectMedia = { url: string; alt: string; caption?: string | null };

export type PortfolioProject = {
  id: string;
  slug: string;
  title: string;
  indexLabel: string;
  summary: string;
  context: string;
  problem: string;
  constraints: string;
  architecture: string;
  decisions: string;
  outcome: string;
  learnings: string;
  role: string;
  year: string;
  status: string;
  stack: string[];
  features: string[];
  metrics: Metric[];
  media: ProjectMedia[];
  repositoryUrl?: string | null;
  liveUrl?: string | null;
  coverUrl?: string | null;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  updatedAt?: string;
};

export type PortfolioPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readingTime: string;
  category: string;
  tags: string[];
  coverUrl?: string | null;
  published: boolean;
  updatedAt?: string;
};

export type ExperienceItem = { role: string; organization: string; period: string };
export type PortfolioSignal = { value: string; label: string; detail: string };
export type RecognitionItem = { title: string; event: string; organizer: string; result: string; date: string; description: string; certificateUrl?: string | null; imageUrl?: string | null };
export type MilestoneItem = { period: string; title: string; description: string; tags: string[] };
export type EducationItem = { year: string; title: string; subtitle: string; description: string; current: boolean };
export type LanguageItem = { name: string; level: string };
export type SkillCategoryItem = { title: string; skills: string[] };
export type BuildingItem = { name: string; description: string; status: string; tech: string[] };
export type NowItem = { label: string; detail: string };
export type ToolItem = { name: string; detail: string };
export type ToolCategoryItem = { title: string; tools: ToolItem[] };
export type TestimonialItem = { quote: string; author: string; role: string; visible: boolean };
export type GuestbookEntry = { id: string; name: string; message: string; website?: string | null; status: "pending" | "approved" | "rejected"; createdAt: string; approvedAt?: string | null };

export type SiteSettingsData = {
  name: string;
  heroEyebrow: string;
  heroTitle: string;
  heroStatement: string;
  heroDescription: string;
  heroArtworkUrl?: string | null;
  location: string;
  timezone: string;
  email: string;
  profileImageUrl?: string | null;
  profileSectionEyebrow: string;
  profileSectionTitle: string;
  profileSectionDescription: string;
  profileKicker: string;
  aboutTitle: string;
  aboutBody: string;
  availability: string;
  skills: string[];
  experience: ExperienceItem[];
  signals: PortfolioSignal[];
  achievements: RecognitionItem[];
  milestones: MilestoneItem[];
  education: EducationItem[];
  languages: LanguageItem[];
  skillCategories: SkillCategoryItem[];
  labSectionEyebrow: string;
  labSectionTitle: string;
  labSectionDescription: string;
  currentBuilding: BuildingItem[];
  nowFocus: NowItem[];
  nowVibe: NowItem[];
  toolCategories: ToolCategoryItem[];
  testimonials: TestimonialItem[];
  nowLastUpdated: string;
  certificateBundleUrl?: string | null;
  guestbookEnabled: boolean;
  guestbookTitle: string;
  guestbookBody: string;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  instagramUrl?: string | null;
  resumeUrl?: string | null;
  contactTitle: string;
  contactBody: string;
  seoTitle: string;
  seoDescription: string;
};

export const fallbackSignals: PortfolioSignal[] = [
  { value: "06", label: "Active projects", detail: "Published products spanning legal technology, family-business operations, career-readiness systems, and independent software." },
  { value: "04", label: "Problem domains", detail: "Legal technology, public-service reporting, career readiness, and conversational AI—each shaped around a concrete workflow and real constraints." },
  { value: "01", label: "Build principle", detail: "Start with the human problem, make the system understandable, and ship something useful enough for people to return to." },
  { value: "03", label: "Competition placements", detail: "National-level recognition across industrial engineering, biomedical engineering, and chemistry." },
];

export const fallbackAchievements: RecognitionItem[] = [
  {
    title: "IE Games 21st Edition",
    event: "IE Games Competition",
    organizer: "HMTI ITS — Institut Teknologi Sepuluh Nopember",
    result: "2nd Winner",
    date: "February 2026",
    description: "Placed second at the Industrial Engineering Games organized by the Department of Industrial and Systems Engineering, ITS.",
    certificateUrl: "/documents/kumpulan-sertifikat-arya.pdf#page=1",
    imageUrl: "/certificates/ie-games.webp",
  },
  {
    title: "BEPRO 2025",
    event: "Biomedical Engineering Prime Competition",
    organizer: "BEACON — Biomedical Engineering Community",
    result: "2nd Place (Juara 2)",
    date: "December 2025",
    description: "Won second place in the national Biomedical Engineering Prime Competition as part of team Bismillah123 from SMAN 16 Surabaya.",
    certificateUrl: "/documents/kumpulan-sertifikat-arya.pdf#page=2",
    imageUrl: "/certificates/bepro.webp",
  },
  {
    title: "OLKIM Unesa 2025",
    event: "Chemistry Olympiad",
    organizer: "HMP Kimia FMIPA — Universitas Negeri Surabaya",
    result: "5th Place (Juara Harapan 2)",
    date: "October 2025",
    description: "Achieved Juara Harapan 2 in the national chemistry olympiad together with Ahmad Alif Al K. representing SMAN 16 Surabaya.",
    certificateUrl: "/documents/kumpulan-sertifikat-arya.pdf#page=7",
    imageUrl: "/certificates/olkim.webp",
  },
];

export const fallbackMilestones: MilestoneItem[] = [
  {
    period: "2023",
    title: "Started coding seriously",
    description: "Began with Python and JavaScript, building scripts and bots that turned experimentation into a repeatable engineering practice.",
    tags: ["Python", "JavaScript"],
  },
  {
    period: "Early 2024",
    title: "Shipped the first WhatsApp product",
    description: "Built StickerinAja and learned production deployment, authentication, messaging reliability, and media processing through a real user workflow.",
    tags: ["Node.js", "Baileys", "Sharp", "Koyeb"],
  },
  {
    period: "Mid 2024",
    title: "Founded the JalaJO ecosystem",
    description: "Started a six-application monorepo designed to share identity and infrastructure while preserving independent product boundaries.",
    tags: ["Next.js", "Turborepo", "TypeScript"],
  },
  {
    period: "2025",
    title: "Earned national competition recognition",
    description: "Placed at BEPRO and OLKIM while continuing to ship technical products, proving range beyond software-only work.",
    tags: ["BEPRO", "OLKIM", "National level"],
  },
  {
    period: "2026",
    title: "Built Laras around one living profile",
    description: "Designed a bilingual career-readiness ecosystem where documents, applications, interview preparation, English practice, and essays share one verified source of truth.",
    tags: ["Next.js", "Prisma", "Turso", "Product systems"],
  },
  {
    period: "2026",
    title: "Entered Universitas Airlangga",
    description: "Accepted into the Faculty of Law while continuing to explore the boundary between technology, systems, governance, and legal study.",
    tags: ["UNAIR", "Faculty of Law"],
  },
];
export const fallbackEducation: EducationItem[] = [
  {
    year: "2026",
    title: "Universitas Airlangga",
    subtitle: "Faculty of Law (FH)",
    description: "Accepted at one of Indonesia's top universities. Pursuing legal studies while continuing to build tech projects.",
    current: true,
  },
  {
    year: "2024—2025",
    title: "SMAN 16 Surabaya",
    subtitle: "High School Diploma",
    description: "Graduated from one of Surabaya's leading high schools. Won multiple national competitions during this period.",
    current: false,
  },
];

export const fallbackLanguages: LanguageItem[] = [
  { name: "Indonesian", level: "Native" },
  { name: "Javanese", level: "Native" },
  { name: "English", level: "Fluent" },
];

export const fallbackSkillCategories: SkillCategoryItem[] = [
  { title: "Languages", skills: ["Python", "JavaScript/Node.js", "Dart/Flutter", "Rust (learning)", "Shell/Bash"] },
  { title: "AI / LLM", skills: ["DeepSeek", "Gemini", "Claude (API + Claude Code)", "Ollama", "Cohere Embeddings", "RAG", "Multi-Agent Orchestration"] },
  { title: "Backend", skills: ["Express.js", "FastAPI", "aiogram", "asyncio", "REST APIs", "WebSocket (Baileys/WA)"] },
  { title: "Databases", skills: ["SQLite", "Turso (libsql)", "PostgreSQL (PGLite)", "Redis (Upstash)", "Qdrant (vector DB)"] },
  { title: "DevOps", skills: ["Git/GitHub", "Vercel", "Koyeb", "Docker", "Termux (Android server)", "Windows/WSL", "Cron Automation"] },
  { title: "Design", skills: ["Dark Theme Systems", "Linear/Stripe Aesthetic", "Anti-Slop UI", "DESIGN.md Tokens", "Geist + IBM Plex Sans"] },
];

export const fallbackCurrentBuilding: BuildingItem[] = [
  {
    name: "Laras",
    description: "Building a career and opportunity readiness ecosystem with five integrated verticals, bilingual workflows, revision history, and verified personal data as the source of truth.",
    status: "Active Development",
    tech: ["Next.js", "Prisma", "Turso", "Supabase"],
  },
  {
    name: "JalaBot",
    description: "Polishing the Smart Match Algorithm and adding Gemini 2.5 Flash integration for more natural conversations.",
    status: "In Progress",
    tech: ["Python", "Gemini API", "Redis"],
  },
  {
    name: "JalaJO Platform",
    description: "Expanding the ecosystem with new microservices and improving the monorepo architecture for a better developer experience.",
    status: "Ongoing",
    tech: ["Next.js", "Turborepo", "TypeScript"],
  },
];

export const fallbackNowFocus: NowItem[] = [
  { label: "Shipping Laras", detail: "Polishing the shared profile model, document revision flow, application operations, interview preparation, and English practice into one coherent product." },
  { label: "Writing about RAG", detail: "Drafting a deep-dive on building personality-accurate chat clones from chat history. Halfway done." },
  { label: "Designing trustworthy generation", detail: "Refining verification, evidence-aware writing, version history, and editable outputs so AI assists without inventing personal details." },
];

export const fallbackNowVibe: NowItem[] = [
  { label: "Listening to", detail: "NIKI's “Buzz” album on repeat. Perfect for late-night coding." },
  { label: "Drinking", detail: "Tubruk + susu kental manis. The Surabaya way." },
  { label: "Based in", detail: "Surabaya, Indonesia — UTC+7. Online most active 9pm–2am." },
];

export const fallbackToolCategories: ToolCategoryItem[] = [
  {
    title: "Hardware",
    tools: [
      { name: "MacBook Air M2", detail: "13-inch, 16GB RAM, 512GB SSD" },
      { name: "AOC 27-inch 144Hz", detail: "External monitor for side-by-side coding" },
      { name: "Keychron K3", detail: "Low-profile mechanical, brown switches" },
      { name: "Logitech MX Master 3S", detail: "Quiet click, infinite scroll" },
    ],
  },
  {
    title: "Editor & Shell",
    tools: [
      { name: "Cursor", detail: "Primary editor — AI-native fork of VS Code" },
      { name: "VS Code", detail: "Backup editor for pair programming" },
      { name: "Ghostty", detail: "Fast GPU-accelerated terminal" },
      { name: "Zsh + Starship", detail: "Shell prompt with git context" },
    ],
  },
  {
    title: "AI Stack",
    tools: [
      { name: "Claude Code", detail: "Daily driver for agentic coding" },
      { name: "DeepSeek V4 Pro", detail: "Generation model in WirtzBot" },
      { name: "Cohere Embed v3", detail: "Multilingual embeddings for RAG" },
      { name: "Gemini 2.5 Flash", detail: "Fast facilitation in JalaBot" },
    ],
  },
  {
    title: "Design",
    tools: [
      { name: "Figma", detail: "Mockups and design exploration" },
      { name: "Linear", detail: "Issue tracking + project management" },
      { name: "Excalidraw", detail: "Architecture diagrams and whiteboarding" },
      { name: "Tailwind v4", detail: "Design system foundation" },
    ],
  },
  {
    title: "Infra & Deploy",
    tools: [
      { name: "Koyeb", detail: "Global edge for WhatsApp bots" },
      { name: "Turso (libsql)", detail: "Distributed SQLite + vector storage" },
      { name: "Upstash Redis", detail: "Serverless sessions for JalaBot" },
      { name: "Cloudflare", detail: "DNS, CDN, and edge functions" },
    ],
  },
  {
    title: "Essentials",
    tools: [
      { name: "Ngopi Susu", detail: "Indonesian milk coffee — fuel for late builds" },
      { name: "Spotify", detail: "Lo-fi beats for deep work sessions" },
      { name: "Notion", detail: "Personal knowledge base and journaling" },
      { name: "Raycast", detail: "Launcher, clipboard history, snippets" },
    ],
  },
];

export const fallbackTestimonials: TestimonialItem[] = [
  {
    quote: "Laras turns a fragmented career-preparation workflow into one coherent system. The strongest idea is not generation itself, but the decision to make verified profile data the shared foundation for every output.",
    author: "Product Review Note",
    role: "Laras architecture review",
    visible: false,
  },
  {
    quote: "WirtzBot is uncanny. The way it captures the Surabaya slang and personality — it's clear Arya understands both the technical RAG pipeline and the cultural nuance. The 9,842 vectors aren't just a number, they represent real attention to data quality.",
    author: "WhatsApp Bot Enthusiast",
    role: "WirtzBot Tester",
    visible: false,
  },
  {
    quote: "Building an entire ecosystem of 6 integrated apps as a solo founder is no small feat. The JalaJO monorepo architecture with Turborepo shows maturity in how Arya thinks about scalability and developer experience.",
    author: "Fellow Developer",
    role: "Code Reviewer",
    visible: false,
  },
];

export const fallbackSettings: SiteSettingsData = {
  name: "Arya Rizky Ardhi Pratama",
  heroEyebrow: "Web Developer & Product Builder · Surabaya",
  heroTitle: "Web Developer & Product Builder",
  heroStatement: "I build practical software across career-readiness systems, messaging products, and web infrastructure.",
  heroDescription: "My work starts with a concrete problem, a constrained system, and the discipline to ship something people can actually use.",
  heroArtworkUrl: "/sakura-hero-ink-wash.webp",
  location: "Surabaya, Indonesia",
  timezone: "UTC+7 · WIB",
  email: "aryarizkyardhipratama@gmail.com",
  profileImageUrl: null,
  profileSectionEyebrow: "02 / 人物誌",
  profileSectionTitle: "Profile, recognition, and trajectory",
  profileSectionDescription: "A complete view of the person behind the products: practice, education, competition results, and the path that connects them.",
  profileKicker: "Builder first · systems-minded · product-aware",
  aboutTitle: "Builder first, technology second.",
  aboutBody: "I am Arya Rizky, a web developer and product builder from Surabaya and the solo founder of the JalaJO ecosystem. I work across product design, backend architecture, trustworthy AI-assisted workflows, messaging systems, and deployment — usually owning the complete path from first prototype to a running service. Alongside technology, I have competed in national science and engineering events and am continuing my studies at Universitas Airlangga's Faculty of Law.",
  availability: "Open to selected product collaborations, engineering work, open-source conversations, and ambitious problems with clear constraints.",
  skills: ["Product engineering", "Career-readiness systems", "Trustworthy AI workflows", "Next.js", "Messaging systems", "Infrastructure"],
  experience: [
    { role: "Solo founder", organization: "JalaJO ecosystem", period: "2024—Present" },
    { role: "Product creator", organization: "Laras", period: "2026—Present" },
    { role: "Web developer", organization: "Bots, platforms, and experiments", period: "2023—Present" },
  ],
  signals: fallbackSignals,
  achievements: fallbackAchievements,
  milestones: fallbackMilestones,
  education: fallbackEducation,
  languages: fallbackLanguages,
  skillCategories: fallbackSkillCategories,
  labSectionEyebrow: "03 / 研究室",
  labSectionTitle: "Now, lab, and field notes",
  labSectionDescription: "Current builds, working habits, tools, and technical writing — the active layer behind the finished case studies.",
  currentBuilding: fallbackCurrentBuilding,
  nowFocus: fallbackNowFocus,
  nowVibe: fallbackNowVibe,
  toolCategories: fallbackToolCategories,
  testimonials: fallbackTestimonials,
  nowLastUpdated: "July 2026",
  certificateBundleUrl: "/documents/kumpulan-sertifikat-arya.pdf",
  guestbookEnabled: true,
  guestbookTitle: "Leave a trace in the guestbook.",
  guestbookBody: "A short note, question, or observation is welcome. New entries are reviewed before they appear publicly.",
  githubUrl: "https://github.com/algojogacor",
  linkedinUrl: "https://www.linkedin.com/in/aryarizkyardhipratama/",
  instagramUrl: "https://instagram.com/aryarizky04",
  resumeUrl: null,
  contactTitle: "Have a problem worth building around?",
  contactBody: "Send a concise note about the product, constraint, system, or collaboration you are considering. I read every message myself.",
  seoTitle: "Arya Rizky Ardhi Pratama | Web Developer & Product Builder",
  seoDescription: "Official portfolio of Arya Rizky Ardhi Pratama (Arya Rizky), a web developer and product builder in Surabaya creating useful web products, AI workflows, and digital systems.",
};

export const fallbackProjects: PortfolioProject[] = [
  {
    id: "fallback-kontrakpaham",
    slug: "kontrakpaham",
    title: "KontrakPaham",
    indexLabel: "01",
    summary: "An Indonesian contract-analysis web application that accepts PDF, DOCX, or pasted text, identifies potentially harmful clauses, explains risk in plain language, and suggests actions before signing.",
    context: "Indonesian contracts can contain dense legal language that is difficult to evaluate quickly before a person signs or negotiates.",
    problem: "Give users a fast way to surface potentially problematic clauses, understand the practical risk in ordinary language, and identify useful next steps without presenting the product as a substitute for professional legal advice.",
    constraints: "The product supports PDF, DOCX, and pasted text in Indonesian. Its public interface explicitly positions the result as legal education and must keep risk explanations understandable rather than burying them in technical language.",
    architecture: "The repository uses Next.js and React with TypeScript, Tailwind CSS, Shadcn UI, Prisma with libSQL, NextAuth.js, and an AI SDK for the analysis workflow.",
    decisions: "The interface leads with three concrete outputs: detected risk, a plain-language explanation, and an actionable suggestion. Format support is visible before upload so users understand what the analysis accepts.",
    outcome: "KontrakPaham is deployed as a live web application with an Indonesian contract upload and analysis flow.",
    learnings: "The current product direction keeps legal context, understandable explanation, and explicit limitations visible alongside AI-assisted analysis.",
    role: "Product design and full-stack engineering",
    year: "2026",
    status: "Live",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "libSQL"],
    features: ["PDF, DOCX, and text input", "Risk detection", "Plain-language explanations", "Action suggestions", "Indonesian contract support"],
    metrics: [
      { label: "Input formats", value: "3" },
      { label: "Primary language", value: "Indonesian" },
    ],
    media: [],
    repositoryUrl: "https://github.com/algojogacor/KontrakPaham",
    liveUrl: "https://kontrakpaham.aryariap.my.id",
    coverUrl: "/projects/kontrakpaham-cover.png",
    featured: true,
    published: true,
    sortOrder: 1,
  },
  {
    id: "fallback-griyalapor",
    slug: "griyalapor",
    title: "GriyaLapor",
    indexLabel: "02",
    summary: "An internal daily financial-recording application for the family PPOB business, covering transactions, expenses, categories, reports, and recurring operational calculations.",
    context: "A family PPOB business needs a lightweight way to record daily activity and see income and expenditure across practical operating periods.",
    problem: "Replace scattered manual calculations with one internal workflow for recording transactions and expenses, grouping them by category, and reviewing business reports.",
    constraints: "The application is an internal business tool. It must remain quick to use during daily operations and keep the main recording actions immediately accessible.",
    architecture: "The current product surface is organized around transactions, expenses, categories, reports, settings, CSV import, quick-entry actions, and an AI assistant.",
    decisions: "The dashboard puts daily recording first, then presents today, week, and month summaries for income and expenditure. CSV import supports existing operational data.",
    outcome: "GriyaLapor is deployed as a live internal web application for the family PPOB business.",
    learnings: "The current interface prioritizes rapid entry and visible operating summaries over a dense general-purpose accounting surface.",
    role: "Product design and full-stack engineering",
    year: "2026",
    status: "Internal use",
    stack: [],
    features: ["Transaction recording", "Expense recording", "Daily, weekly, and monthly summaries", "Categories and reports", "CSV import", "AI assistant"],
    metrics: [],
    media: [],
    repositoryUrl: null,
    liveUrl: "https://griyalapor.aryariap.my.id",
    coverUrl: "/projects/griyalapor-cover.png",
    featured: true,
    published: true,
    sortOrder: 2,
  },
  {
    id: "fallback-laras",
    slug: "laras",
    title: "Laras",
    indexLabel: "03",
    summary: "A bilingual career and opportunity readiness ecosystem that turns one verified profile into documents, application operations, interview preparation, English practice, and opportunity essays.",
    context: "Career preparation is usually fragmented across resume builders, spreadsheets, interview notes, language-practice apps, and disconnected AI prompts. Each tool asks for the same personal history again, and the generated output quickly drifts away from the user’s actual experience.",
    problem: "Create one coherent system in which a living user profile becomes the source of truth for every career and opportunity workflow, while keeping generated output editable, attributable, and resistant to invented personal details.",
    constraints: "Five substantial product verticals must share one data model without becoming a monolith. The experience must work in Indonesian and English, remain useful before AI generation, support local development and serverless deployment, and keep listening audio pre-generated rather than triggering expensive TTS at play time.",
    architecture: "A Next.js application coordinates a shared UserProfile model through Prisma and libSQL/Turso. Document Suite, Application Ops, Interview Prep, English Readiness, and Opportunity Essays read from the same profile, while document versions, revision requests, practice sessions, certificate records, and audit logs preserve history and accountability. Supabase-backed services are prepared for production authentication and media storage.",
    decisions: "The profile is treated as a product primitive rather than an onboarding form. Generation must verify missing context before writing, every output remains editable, follow-up changes create explicit versions, and application tracking stays user-controlled instead of becoming an auto-apply bot. Indonesian and English are first-class modes rather than translated afterthoughts.",
    outcome: "Laras now has an integrated foundation for five career-readiness verticals, bilingual interface and document conventions, structured revision history, DOCX/PDF/PPTX-oriented output workflows, application tracking, interview sets, English practice sessions, and practice-certificate records — all connected to one profile model.",
    learnings: "For AI-assisted career products, provenance and editability matter more than a flashy first draft. The hardest design problem is deciding what the system is allowed to infer, what it must ask, and how a user can inspect or reverse every generated change.",
    role: "Product design and full-stack engineering",
    year: "2026",
    status: "Active development",
    stack: ["Next.js", "TypeScript", "Prisma", "Turso", "Supabase"],
    features: ["One living profile", "5 integrated verticals", "Indonesian + English", "Versioned revisions", "Document exports"],
    metrics: [
      { label: "Verticals", value: "5" },
      { label: "Languages", value: "2" },
      { label: "Source of truth", value: "1 profile" },
    ],
    media: [],
    repositoryUrl: "https://github.com/algojogacor/laras",
    liveUrl: null,
    coverUrl: null,
    featured: true,
    published: true,
    sortOrder: 3,
  },
  {
    id: "fallback-wirtzbot",
    slug: "wirtzbot",
    title: "WirtzBot",
    indexLabel: "04",
    summary: "A WhatsApp personality system using retrieval over 9,842 vectors from two years of chat history, tuned for Surabaya speech patterns.",
    context: "Most LLM chatbots converge on a polished, generic register that does not resemble how people actually speak in a specific friendship or city.",
    problem: "Retrieve not only relevant information, but also the right conversational register for a particular person and relationship.",
    constraints: "Low-resource local language, noisy private chat data, low inference cost, and a WhatsApp interface that users already understand.",
    architecture: "Baileys handles messaging, Cohere creates multilingual embeddings, Turso stores vectors and metadata, and DeepSeek generates replies from relationship-specific retrieved examples.",
    decisions: "No model fine-tuning. Conversation-partner metadata narrows retrieval before generation so tone comes from real examples instead of a generic style prompt.",
    outcome: "The system can answer with recognizably local phrasing while keeping retrieval and generation inexpensive enough for everyday conversation.",
    learnings: "Semantic similarity is not enough for personality. Register, relationship, and rhythm need to be modeled as retrieval context.",
    role: "Product and engineering",
    year: "2026",
    status: "Prototype",
    stack: ["Node.js", "Baileys", "Cohere", "DeepSeek", "Turso"],
    features: ["9,842 vectors", "Partner-aware retrieval", "Surabaya register", "WhatsApp delivery"],
    metrics: [
      { label: "Vectors", value: "9,842" },
      { label: "Source history", value: "2 years" },
      { label: "Interface", value: "WhatsApp" },
    ],
    media: [],
    repositoryUrl: "https://github.com/algojogacor/wirtzbot-wa",
    liveUrl: null,
    coverUrl: null,
    featured: false,
    published: false,
    sortOrder: 4,
  },
  {
    id: "fallback-jalajo",
    slug: "jalajo-ecosystem",
    title: "JalaJO Ecosystem",
    indexLabel: "05",
    summary: "A six-application monorepo connecting a hub, forum, fact-checker, AI assistant, education product, and the main platform.",
    context: "Several related products were evolving separately, each repeating authentication, visual patterns, and infrastructure decisions.",
    problem: "Create one product ecosystem without forcing every application into the same release cycle or losing clear ownership boundaries.",
    constraints: "Shared identity and design, independently deployable applications, limited team resources, and consistent developer experience.",
    architecture: "A Turborepo monorepo shares typed packages, design tokens, authentication contracts, and build tooling while keeping application code isolated.",
    decisions: "Only stable cross-product concerns become shared packages. Product-specific logic stays local to avoid a central package becoming a hidden monolith.",
    outcome: "Six applications can present one coherent product identity while retaining independent development paths.",
    learnings: "A monorepo is valuable when ownership boundaries are explicit. Shared code without governance simply moves duplication into coupling.",
    role: "Founder and full-stack developer",
    year: "2025—2026",
    status: "Private development",
    stack: ["Next.js", "Turborepo", "TypeScript", "AI APIs"],
    features: ["6 applications", "Shared auth", "Shared design system", "Independent deployments"],
    metrics: [
      { label: "Applications", value: "6" },
      { label: "Repository", value: "Monorepo" },
      { label: "Language", value: "TypeScript" },
    ],
    media: [],
    repositoryUrl: null,
    liveUrl: null,
    coverUrl: null,
    featured: false,
    published: true,
    sortOrder: 5,
  },
  {
    id: "fallback-stickerinaja",
    slug: "stickerinaja",
    title: "StickerinAja",
    indexLabel: "06",
    summary: "A WhatsApp tool that turns text, images, crops, circles, and short videos into ready-to-send stickers.",
    context: "Sticker creation is a small task repeated frequently, but most workflows require leaving WhatsApp for a separate editing application.",
    problem: "Make common sticker transformations available through one conversational interface with predictable processing time.",
    constraints: "Media size limits, video conversion cost, unreliable messaging connections, and a small deployment footprint.",
    architecture: "Baileys receives commands and media, Sharp handles image operations, a video pipeline creates compatible output, and persistent user state is stored outside the container.",
    decisions: "The command surface stays narrow and task-based. Processing paths are isolated by media type so one expensive conversion cannot block lightweight image requests.",
    outcome: "Four common sticker workflows are available without leaving the user’s existing chat context.",
    learnings: "For utility bots, predictable failure messages and input limits matter as much as the transformation itself.",
    role: "Creator",
    year: "2025",
    status: "Deployed",
    stack: ["Node.js", "Baileys", "Sharp", "Turso", "Koyeb"],
    features: ["Text stickers", "Image crop", "Circle crop", "Video stickers"],
    metrics: [{ label: "Workflows", value: "4" }, { label: "Deployment", value: "Koyeb" }],
    media: [],
    repositoryUrl: "https://github.com/algojogacor/StickerinAja",
    liveUrl: null,
    coverUrl: null,
    featured: false,
    published: true,
    sortOrder: 6,
  },
  {
    id: "fallback-jalabot",
    slug: "jalabot",
    title: "JalaBot",
    indexLabel: "07",
    summary: "An anonymous Telegram matchmaking experiment combining asynchronous sessions, persistent profiles, and assisted conversation prompts.",
    context: "Anonymous matching products need to balance fast pairing with privacy, session continuity, and enough structure to prevent empty conversations.",
    problem: "Coordinate anonymous pair sessions reliably while keeping user identity separated from active conversation state.",
    constraints: "Private identities, expiring sessions, concurrent chats, moderation boundaries, and a low-cost deployment model.",
    architecture: "aiogram coordinates Telegram events, Redis stores active sessions, Postgres-compatible persistence stores durable profiles, and an LLM assists with optional conversation prompts.",
    decisions: "Ephemeral and durable state are separated. Matching remains deterministic and inspectable; AI assists conversation but does not determine identity or access.",
    outcome: "A working private prototype established the session and matching architecture before broader product validation.",
    learnings: "In social systems, safety and state transitions are the product architecture—not secondary moderation features.",
    role: "Creator",
    year: "2026",
    status: "In development",
    stack: ["Python", "aiogram", "Redis", "PostgreSQL", "Gemini"],
    features: ["Anonymous sessions", "Smart matching", "Redis state", "Assisted prompts"],
    metrics: [{ label: "Status", value: "Private beta" }, { label: "Session store", value: "Redis" }],
    media: [],
    repositoryUrl: null,
    liveUrl: null,
    coverUrl: null,
    featured: false,
    published: true,
    sortOrder: 7,
  },
];

export const fallbackPosts: PortfolioPost[] = [
  {
    id: "fallback-post-laras",
    slug: "designing-laras-around-one-living-profile",
    title: "Designing Laras around one living profile",
    excerpt: "Why career documents, application tracking, interview prep, English practice, and opportunity essays should share the same verified personal context.",
    content: `Career preparation tools usually begin with an output: a CV, an interview answer, or an essay. Laras begins with the person. The central design decision is that one living profile becomes the shared source of truth for every vertical.

## The profile is infrastructure

Experience entries preserve achievements and context notes, skills record where they were actually used, and preferences separate interface language from document language and target region. This means a cover letter, interview answer, and scholarship essay can draw from the same evidence without repeating onboarding.

## Generation must know its limits

Laras is designed to ask when details are missing rather than inventing them. Generated documents stay editable, follow-up instructions create explicit versions, and the user can inspect what changed. The goal is not to hide AI behind polish; it is to keep authorship and evidence visible.

## Five products, one foundation

Document Suite, Application Ops, Interview Prep, English Readiness, and Opportunity Essays are substantial workflows of their own. Their cohesion comes from the shared data model, not from forcing every interface into the same pattern.`,
    date: "2026-07-11",
    readingTime: "6 min",
    category: "Product systems",
    tags: ["Laras", "Next.js", "Product design", "Trustworthy AI"],
    coverUrl: null,
    published: true,
  },
  {
    id: "fallback-post-rag",
    slug: "rag-vectors-surabaya-dialect",
    title: "Retrieval is also about register",
    excerpt: "What 9,842 chat vectors taught me about preserving relationship and local speech in a WhatsApp system.",
    content: `Semantic similarity can retrieve the right topic and still produce the wrong person. WirtzBot became convincing only after retrieval accounted for the conversation partner and the register used with that person.\n\n## Local language is product context\n\nSurabaya phrasing is not a decorative prompt. Pronouns, rhythm, and familiarity communicate the relationship itself. The system therefore retrieves examples from the right relationship before generation.`,
    date: "2026-05-28",
    readingTime: "4 min",
    category: "AI",
    tags: ["RAG", "WhatsApp", "Indonesia"],
    coverUrl: null,
    published: true,
  },
  {
    id: "fallback-post-ie-games",
    slug: "winning-2nd-at-ie-games",
    title: "Winning 2nd at IE Games: what 48 hours of competition taught me",
    excerpt: "A reflection on placing second at IE Games 21st Edition at ITS — scope, pressure, sleep, and the discipline of building a demo that survives the clock.",
    content: `Forty-eight hours, one problem statement, and a solo entry. IE Games taught me more about shipping under pressure than any polished retrospective could.

## The strategy

I decided not to attempt everything. I selected the three features the judges would actually experience, built the demonstration flow first, and protected that scope from every attractive distraction.

## What worked

A familiar stack removed setup decisions. A simple Must / Should / Maybe board kept the project honest. Thinking about the demo before the backend forced every technical decision to serve an observable outcome.

## What broke

At hour 32, the AI integration began timing out under load. The cause was simple connection pooling, but exhaustion turned a small fix into hours of diagnosis.

## The lesson

Sleep is part of engineering capacity. So is writing down the reason a feature exists before the pressure begins. Both protect judgment when the clock gets loud.`,
    date: "2026-02-20",
    readingTime: "6 min",
    category: "Thoughts",
    tags: ["Competition", "Hackathon", "ITS", "Lessons"],
    coverUrl: null,
    published: true,
  },
  {
    id: "fallback-post-asyncio",
    slug: "asyncio-credential-pools",
    title: "A small pattern for multi-key API rotation",
    excerpt: "An async credential pool that accounts for cooldowns, retries, and backpressure without hiding provider state.",
    content: `A simple round-robin pool ignores cooldowns. A useful pool needs to know when a credential can return to service, which credential was used recently, and what callers should do when every credential is cooling down.\n\nThe implementation can stay small: keep timestamps per key, select the least-recently-used available credential, and await the earliest cooldown when none are available.`,
    date: "2026-04-10",
    readingTime: "7 min",
    category: "Engineering",
    tags: ["Python", "Asyncio", "Patterns"],
    coverUrl: null,
    published: true,
  },
];
