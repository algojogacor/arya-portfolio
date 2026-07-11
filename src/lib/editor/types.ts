import type { PortfolioPost, PortfolioProject, SiteSettingsData } from "@/lib/portfolio-data";

export type Versioned<T> = T & { updatedAt?: string };

export type PortfolioDraft = {
  settings: Versioned<SiteSettingsData>;
  projects: Versioned<PortfolioProject>[];
  posts: Versioned<PortfolioPost>[];
};

export type EditorTarget = {
  entity: "settings" | "project" | "post";
  entityId?: string;
  path: string;
};

export type PreviewPage =
  | { type: "home" }
  | { type: "work" }
  | { type: "project"; id: string }
  | { type: "writing" }
  | { type: "post"; id: string };

export type EditorPreviewMessage =
  | { type: "portfolio-editor:draft"; draft: PortfolioDraft; page: PreviewPage; selected: EditorTarget | null }
  | { type: "portfolio-editor:ready" }
  | { type: "portfolio-editor:select"; target: EditorTarget };

