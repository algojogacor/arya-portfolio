"use client";

import { useEffect, useMemo, useState } from "react";

type Repo = { full_name: string; stargazers_count: number; forks_count: number; updated_at: string };

function repoName(url: string) {
  try { const parsed = new URL(url); return parsed.pathname.replace(/^\//, "").replace(/\.git$/, ""); } catch { return ""; }
}

export function GitHubRepoStats({ repositoryUrl }: { repositoryUrl?: string | null }) {
  const target = useMemo(() => repositoryUrl ? repoName(repositoryUrl) : "", [repositoryUrl]);
  const [repo, setRepo] = useState<Repo | null>(null);
  useEffect(() => {
    if (!target) return;
    let cancelled = false;
    fetch("/api/github").then((response) => response.ok ? response.json() : null).then((data) => {
      if (!cancelled) setRepo(data?.repos?.find((item: Repo) => item.full_name.toLowerCase() === target.toLowerCase()) || null);
    }).catch(() => undefined);
    return () => { cancelled = true; };
  }, [target]);
  if (!repo) return null;
  return <div className="repo-stats" aria-label="Live GitHub repository statistics"><span>{repo.stargazers_count} stars</span><span>{repo.forks_count} forks</span><span>Updated {new Date(repo.updated_at).toLocaleDateString("en", { month: "short", year: "numeric" })}</span></div>;
}
