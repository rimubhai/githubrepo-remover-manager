import { NextRequest, NextResponse } from "next/server";
import { updateGitHubReposArchive } from "@/lib/github";
import { withGitHubAuth } from "@/lib/github/guard";
import { archiveRequestSchema } from "@/lib/github/validators";

export async function PATCH(req: NextRequest) {
  try {
    const authResult = await withGitHubAuth(req, { mutate: true });
    if (!authResult.ok) return authResult.response;

    const rawBody: unknown = await req.json().catch(() => null);
    const parsed = archiveRequestSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid request payload" },
        { status: 400 }
      );
    }

    const { results, rateLimit } = await updateGitHubReposArchive(
      authResult.ctx.accessToken,
      parsed.data.repos,
      parsed.data.archived
    );
    return NextResponse.json({ results, rateLimit });
  } catch (error) {
    console.error("Failed to update repository archive status:", error);
    return NextResponse.json(
      { error: "Failed to update repository archive status" },
      { status: 500 }
    );
  }
}
