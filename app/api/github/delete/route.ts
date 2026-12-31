import { NextRequest, NextResponse } from "next/server";
import type {
  GitHubDeleteRequest,
  GitHubDeleteResult,
} from "@/types/github";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<GitHubDeleteRequest>;
    const { repos, accessToken } = body;

    if (!accessToken) {
      return NextResponse.json(
        { error: "Missing access token" },
        { status: 401 }
      );
    }

    if (!Array.isArray(repos) || repos.length === 0) {
      return NextResponse.json(
        { error: "Missing repositories list" },
        { status: 400 }
      );
    }

    const results: GitHubDeleteResult[] = [];

    for (const fullName of repos) {
      const response = await fetch(`https://api.github.com/repos/${fullName}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Accept: "application/vnd.github+json",
        },
      });
      results.push({ repo: fullName, status: response.status });
    }

    return NextResponse.json({ results });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to delete repos" },
      { status: 500 }
    );
  }
}
