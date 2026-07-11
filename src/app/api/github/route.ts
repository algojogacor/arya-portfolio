import { NextResponse } from "next/server";

// In-memory cache to avoid rate-limiting
let cache: { data: RepoData[] | null; timestamp: number } = {
  data: null,
  timestamp: 0,
};

const CACHE_TTL = 5 * 60 * 1000; // 5 minutes
const FETCH_TIMEOUT_MS = 3500; // 3.5s per request — fail fast, never block page

interface RepoData {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  language: string | null;
  topics: string[];
  updated_at: string;
  open_issues_count: number;
}

const REPOS = [
  "algojogacor/laras",
  "algojogacor/wirtzbot-wa",
  "algojogacor/StickerinAja",
];

async function fetchRepo(repo: string): Promise<RepoData | null> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "arya-portfolio",
      },
      signal: controller.signal,
      next: { revalidate: 300 },
    });

    if (!res.ok) return null;

    const data = await res.json();
    return {
      name: data.name,
      full_name: data.full_name,
      html_url: data.html_url,
      description: data.description,
      stargazers_count: data.stargazers_count ?? 0,
      forks_count: data.forks_count ?? 0,
      watchers_count: data.subscribers_count ?? data.watchers_count ?? 0,
      language: data.language,
      topics: data.topics ?? [],
      updated_at: data.updated_at,
      open_issues_count: data.open_issues_count ?? 0,
    } as RepoData;
  } catch {
    // Timeout, network error, or parse failure — return null, never throw
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function GET() {
  // Return cached data if fresh
  if (cache.data && Date.now() - cache.timestamp < CACHE_TTL) {
    return NextResponse.json({ repos: cache.data, cached: true });
  }

  try {
    const results = await Promise.all(REPOS.map(fetchRepo));
    const validResults = results.filter((r): r is RepoData => r !== null);

    // Only update cache if we got at least one result; otherwise keep stale
    // cache if available, or fall back to empty array (200, not 500).
    if (validResults.length > 0) {
      cache = { data: validResults, timestamp: Date.now() };
    } else if (!cache.data) {
      // No cached data and no fresh data — return empty array so UI hides
      // the stats section gracefully instead of showing a 500 error.
      cache = { data: [], timestamp: Date.now() };
    }

    return NextResponse.json({
      repos: cache.data ?? [],
      cached: true,
      stale: validResults.length === 0,
    });
  } catch (error) {
    console.error("GitHub API unexpected error:", error);

    // Return whatever we have (possibly empty array) — always 200
    return NextResponse.json({
      repos: cache.data ?? [],
      cached: true,
      stale: true,
    });
  }
}
