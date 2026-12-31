import { auth } from "@/lib/auth";
import {
  extractRateLimit,
  fetchWithRetry,
  runWithConcurrency,
  type RateLimitSnapshot,
} from "@/lib/github/batch";
import { MAX_BATCH_SIZE, repoFullNameSchema } from "@/lib/github/validators";
import type {
  GitHubArchiveResult,
  GitHubDeleteResult,
  GitHubRepo,
  GitHubVisibilityResult,
} from "@/types/github";

const GITHUB_API_BASE = "https://api.github.com";
const GITHUB_API_VERSION = "2022-11-28";
const MUTATION_CONCURRENCY = 5;

function githubHeaders(accessToken: string): HeadersInit {
  return {
    Authorization: `Bearer ${accessToken}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": GITHUB_API_VERSION,
    "User-Agent": "githubrepo-remover-manager",
  };
}

export async function getServerSession(requestHeaders: Headers) {
  return auth.api.getSession({ headers: requestHeaders });
}

export async function getGitHubAccessToken(
  requestHeaders: Headers
): Promise<string | null> {
  try {
    const tokenResponse = await auth.api.getAccessToken({
      body: { useAccountCookie: true },
      headers: requestHeaders,
    });
    return tokenResponse?.accessToken ?? null;
  } catch {
    return null;
  }
}

export function isValidRepoFullName(fullName: string): boolean {
  return repoFullNameSchema.safeParse(fullName).success;
}

export async function fetchAllUserReposWithQuota(accessToken: string): Promise<{
  repos: GitHubRepo[];
  rateLimit: RateLimitSnapshot | null;
}> {
  const allRepos: GitHubRepo[] = [];
  let page = 1;
  const maxPages = 10; // Safety cap: up to 1,000 repos
  let latestRateLimit: RateLimitSnapshot | null = null;

  while (page <= maxPages) {
    const res = await fetch(
      `${GITHUB_API_BASE}/user/repos?per_page=100&page=${page}&sort=updated&direction=desc`,
      {
        headers: githubHeaders(accessToken),
        cache: "no-store",
      }
    );

    latestRateLimit = extractRateLimit(res) ?? latestRateLimit;

    if (!res.ok) {
      throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
    }

    const batch = (await res.json()) as GitHubRepo[];
    if (!Array.isArray(batch) || batch.length === 0) break;

    allRepos.push(...batch);
    if (batch.length < 100) break;
    page += 1;
  }

  return { repos: allRepos, rateLimit: latestRateLimit };
}

export async function fetchAllUserRepos(
  accessToken: string
): Promise<GitHubRepo[]> {
  const { repos } = await fetchAllUserReposWithQuota(accessToken);
  return repos;
}

export async function deleteGitHubRepos(
  accessToken: string,
  repoFullNames: string[]
): Promise<{
  results: GitHubDeleteResult[];
  rateLimit: RateLimitSnapshot | null;
}> {
  const uniqueRepos = Array.from(new Set(repoFullNames)).slice(
    0,
    MAX_BATCH_SIZE
  );
  let latestRateLimit: RateLimitSnapshot | null = null;

  const results = await runWithConcurrency(
    uniqueRepos,
    MUTATION_CONCURRENCY,
    async (fullName): Promise<GitHubDeleteResult> => {
      if (!isValidRepoFullName(fullName)) {
        return { repo: fullName, status: 400 };
      }

      const res = await fetchWithRetry(`${GITHUB_API_BASE}/repos/${fullName}`, {
        method: "DELETE",
        headers: githubHeaders(accessToken),
        cache: "no-store",
      });

      latestRateLimit = extractRateLimit(res) ?? latestRateLimit;
      return { repo: fullName, status: res.status };
    }
  );

  return { results, rateLimit: latestRateLimit };
}

export async function updateGitHubReposVisibility(
  accessToken: string,
  repoFullNames: string[],
  isPrivate: boolean
): Promise<{
  results: GitHubVisibilityResult[];
  rateLimit: RateLimitSnapshot | null;
}> {
  const uniqueRepos = Array.from(new Set(repoFullNames)).slice(
    0,
    MAX_BATCH_SIZE
  );
  let latestRateLimit: RateLimitSnapshot | null = null;

  const results = await runWithConcurrency(
    uniqueRepos,
    MUTATION_CONCURRENCY,
    async (fullName): Promise<GitHubVisibilityResult> => {
      if (!isValidRepoFullName(fullName)) {
        return { repo: fullName, status: 400 };
      }

      const res = await fetchWithRetry(`${GITHUB_API_BASE}/repos/${fullName}`, {
        method: "PATCH",
        headers: {
          ...githubHeaders(accessToken),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ private: isPrivate }),
        cache: "no-store",
      });

      latestRateLimit = extractRateLimit(res) ?? latestRateLimit;

      if (res.ok) {
        const updated = (await res.json()) as GitHubRepo;
        return { repo: fullName, status: res.status, private: updated.private };
      }
      return { repo: fullName, status: res.status };
    }
  );

  return { results, rateLimit: latestRateLimit };
}

export async function updateGitHubReposArchive(
  accessToken: string,
  repoFullNames: string[],
  archived: boolean
): Promise<{
  results: GitHubArchiveResult[];
  rateLimit: RateLimitSnapshot | null;
}> {
  const uniqueRepos = Array.from(new Set(repoFullNames)).slice(
    0,
    MAX_BATCH_SIZE
  );
  let latestRateLimit: RateLimitSnapshot | null = null;

  const results = await runWithConcurrency(
    uniqueRepos,
    MUTATION_CONCURRENCY,
    async (fullName): Promise<GitHubArchiveResult> => {
      if (!isValidRepoFullName(fullName)) {
        return { repo: fullName, status: 400 };
      }

      const res = await fetchWithRetry(`${GITHUB_API_BASE}/repos/${fullName}`, {
        method: "PATCH",
        headers: {
          ...githubHeaders(accessToken),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ archived }),
        cache: "no-store",
      });

      latestRateLimit = extractRateLimit(res) ?? latestRateLimit;

      if (res.ok) {
        const updated = (await res.json()) as GitHubRepo;
        return {
          repo: fullName,
          status: res.status,
          archived: updated.archived,
        };
      }
      return { repo: fullName, status: res.status };
    }
  );

  return { results, rateLimit: latestRateLimit };
}
