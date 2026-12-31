import { NextRequest, NextResponse } from "next/server";
import { deleteGitHubRepos } from "@/lib/github";
import { withGitHubAuth } from "@/lib/github/guard";
import { deleteRequestSchema } from "@/lib/github/validators";

export async function POST(req: NextRequest) {
  try {
    const authResult = await withGitHubAuth(req, { mutate: true });
    if (!authResult.ok) return authResult.response;

    const rawBody: unknown = await req.json().catch(() => null);
    const parsed = deleteRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request payload" },
        { status: 400 }
      );
    }

    const { results, rateLimit } = await deleteGitHubRepos(
      authResult.ctx.accessToken,
      parsed.data.repos
    );
    return NextResponse.json({ results, rateLimit });
  } catch (error) {
    console.error("Failed to delete repositories:", error);
    return NextResponse.json(
      { error: "Failed to delete repositories" },
      { status: 500 }
    );
  }
}
