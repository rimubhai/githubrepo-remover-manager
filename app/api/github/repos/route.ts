import { NextRequest, NextResponse } from "next/server";
import { fetchAllUserReposWithQuota } from "@/lib/github";
import { withGitHubAuth } from "@/lib/github/guard";

export async function GET(req: NextRequest) {
  try {
    const authResult = await withGitHubAuth(req);
    if (!authResult.ok) return authResult.response;

    const { repos, rateLimit } = await fetchAllUserReposWithQuota(
      authResult.ctx.accessToken
    );
    return NextResponse.json({ repos, rateLimit });
  } catch (error) {
    console.error("Failed to fetch repositories:", error);
    return NextResponse.json(
      { error: "Failed to fetch repositories" },
      { status: 500 }
    );
  }
}
