export interface RateLimitSnapshot {
  remaining: number;
  limit: number;
  resetAt: string | null;
}

export function extractRateLimit(res: Response): RateLimitSnapshot | null {
  const remainingRaw = res.headers.get("x-ratelimit-remaining");
  const limitRaw = res.headers.get("x-ratelimit-limit");
  const resetRaw = res.headers.get("x-ratelimit-reset");
  if (!remainingRaw || !limitRaw) return null;

  const remaining = Number.parseInt(remainingRaw, 10);
  const limit = Number.parseInt(limitRaw, 10);
  if (!Number.isFinite(remaining) || !Number.isFinite(limit)) return null;

  const resetSec = resetRaw ? Number.parseInt(resetRaw, 10) : NaN;
  const resetAt = Number.isFinite(resetSec)
    ? new Date(resetSec * 1000).toISOString()
    : null;

  return { remaining, limit, resetAt };
}

/**
 * Bounded concurrency worker pool for GitHub REST mutations.
 * Keeps requests fast without triggering GitHub secondary abuse rate limits.
 */
export async function runWithConcurrency<T, R>(
  items: T[],
  concurrency: number,
  worker: (item: T) => Promise<R>
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let nextIndex = 0;

  async function runWorker() {
    while (nextIndex < items.length) {
      const current = nextIndex;
      nextIndex += 1;
      const item = items[current];
      if (item === undefined) continue;
      results[current] = await worker(item);
    }
  }

  const workerCount = Math.max(1, Math.min(concurrency, items.length));
  await Promise.all(Array.from({ length: workerCount }, () => runWorker()));
  return results;
}

export async function fetchWithRetry(
  url: string,
  init: RequestInit,
  maxRetries = 1
): Promise<Response> {
  let attempt = 0;
  while (true) {
    const res = await fetch(url, init);
    if (
      (res.status === 429 || res.status === 503) &&
      attempt < maxRetries
    ) {
      const retryAfterSec = Number.parseInt(
        res.headers.get("retry-after") ?? "1",
        10
      );
      const delayMs = Math.min(
        3000,
        (Number.isFinite(retryAfterSec) ? retryAfterSec : 1) * 1000
      );
      await new Promise((resolve) => setTimeout(resolve, delayMs));
      attempt += 1;
      continue;
    }
    return res;
  }
}
