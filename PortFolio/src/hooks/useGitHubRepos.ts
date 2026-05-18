import { fetchGitHubRepos } from "../lib/github";
import type { GitHubRepo } from "../data/projects";
import { fallbackRepos } from "../data/projects";

const CACHE_KEY = "github_repos_cache";
const CACHE_DURATION = 15 * 60 * 1000; // 15 minutes

function getCachedRepos(): GitHubRepo[] | null {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (!cached) return null;
    const { data, timestamp } = JSON.parse(cached);
    if (Date.now() - timestamp > CACHE_DURATION) {
      sessionStorage.removeItem(CACHE_KEY);
      return null;
    }
    return data;
  } catch {
    return null;
  }
}

function cacheRepos(repos: GitHubRepo[]): void {
  try {
    sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ data: repos, timestamp: Date.now() })
    );
  } catch {
    // sessionStorage full or unavailable
  }
}

export async function getGitHubRepos(): Promise<{ repos: GitHubRepo[]; error: boolean }> {
  // Check cache first
  const cached = getCachedRepos();
  if (cached) {
    return { repos: cached, error: false };
  }

  try {
    const repos = await fetchGitHubRepos();
    cacheRepos(repos);
    return { repos, error: false };
  } catch {
    return { repos: fallbackRepos, error: true };
  }
}
