import { NextRequest, NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";

export interface GitHubAuthContext {
  accessToken: string;
  userId: string;
}

// Lightweight in-memory sliding-window limiter for mutating endpoints.
// In multi-instance production deployments, back this with Redis/Upstash.
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 30;
const buckets = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const history = (buckets.get(key) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (history.length >= RATE_MAX_REQUESTS) {
    buckets.set(key, history);
    return true;
  }
  history.push(now);
  buckets.set(key, history);
  return false;
}

export function assertSameOrigin(req: NextRequest): boolean {
  const method = req.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") {
    return true;
  }

  const fetchSite = req.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return false;
  }

  const origin = req.headers.get("origin");
  if (!origin) return true; // Non-browser / server calls without Origin header

  const expectedHost = req.headers.get("host");
  try {
    const originUrl = new URL(origin);
    if (expectedHost && originUrl.host === expectedHost) return true;
  } catch {
    return false;
  }

  const configuredBase =
    process.env.BETTER_AUTH_URL ?? process.env.NEXTAUTH_URL;
  if (configuredBase) {
    try {
      return new URL(origin).origin === new URL(configuredBase).origin;
    } catch {
      return false;
    }
  }

  return false;
}

export async function withGitHubAuth(
  req: NextRequest,
  options: { mutate?: boolean } = {}
): Promise<
  | { ok: true; ctx: GitHubAuthContext }
  | { ok: false; response: NextResponse }
> {
  if (options.mutate && !assertSameOrigin(req)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Invalid request origin." },
        { status: 403 }
      ),
    };
  }

  const requestHeaders = await headers();
  const session = await auth.api.getSession({ headers: requestHeaders });

  if (!session) {
    return {
      ok: false,
      response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  if (options.mutate && isRateLimited(`github:${session.user.id}`)) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "Too many requests. Please wait a moment and try again." },
        { status: 429 }
      ),
    };
  }

  let accessToken: string | null = null;
  try {
    const tokenRes = await auth.api.getAccessToken({
      body: { useAccountCookie: true },
      headers: requestHeaders,
    });
    accessToken = tokenRes?.accessToken ?? null;
  } catch {
    accessToken = null;
  }

  if (!accessToken) {
    return {
      ok: false,
      response: NextResponse.json(
        { error: "GitHub access token unavailable. Please sign in again." },
        { status: 401 }
      ),
    };
  }

  return {
    ok: true,
    ctx: { accessToken, userId: session.user.id },
  };
}
