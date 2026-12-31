import { Suspense } from "react";
import { headers } from "next/headers";
import AuthRedirect from "@/components/AuthRedirect";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import {
  fetchAllUserReposWithQuota,
  getGitHubAccessToken,
  getServerSession,
} from "@/lib/github";
import type { RateLimitSnapshot } from "@/lib/github/batch";
import type { GitHubRepo } from "@/types/github";

export default async function DashboardPage() {
  const requestHeaders = await headers();
  const session = await getServerSession(requestHeaders);

  if (!session) {
    return <AuthRedirect />;
  }

  const accessToken = await getGitHubAccessToken(requestHeaders);
  let initialRepos: GitHubRepo[] = [];
  let initialRateLimit: RateLimitSnapshot | null = null;
  let initialError: string | null = null;

  if (!accessToken) {
    initialError =
      "GitHub access token is unavailable. Please sign out and sign in again.";
  } else {
    try {
      const result = await fetchAllUserReposWithQuota(accessToken);
      initialRepos = result.repos;
      initialRateLimit = result.rateLimit;
    } catch (error) {
      console.error("Server repo fetch error:", error);
      initialError = "Failed to load repositories from GitHub.";
    }
  }

  return (
    <Suspense
      fallback={
        <div className="flex h-dvh items-center justify-center bg-canvas font-mono text-xs text-muted-foreground">
          Loading workbench...
        </div>
      }
    >
      <DashboardShell
        initialRepos={initialRepos}
        initialRateLimit={initialRateLimit}
        userName={session.user.name || session.user.email || "developer"}
        initialError={initialError}
      />
    </Suspense>
  );
}
