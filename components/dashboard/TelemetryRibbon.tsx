import { useMemo } from "react";
import {
  formatBytesFromKb,
  formatCompactNumber,
} from "@/lib/language-colors";
import type { RateLimitSnapshot } from "@/lib/github/batch";
import type { GitHubRepo } from "@/types/github";

interface TelemetryRibbonProps {
  repos: GitHubRepo[];
  shownCount: number;
  rateLimit?: RateLimitSnapshot | null;
}

export function TelemetryRibbon({
  repos,
  shownCount,
  rateLimit = null,
}: TelemetryRibbonProps) {
  const metrics = useMemo(() => {
    let pub = 0;
    let priv = 0;
    let archived = 0;
    let forks = 0;
    let stars = 0;
    let sizeKb = 0;

    for (const repo of repos) {
      if (repo.archived) archived += 1;
      else if (repo.fork) forks += 1;
      else if (repo.private) priv += 1;
      else pub += 1;

      stars += repo.stargazers_count;
      sizeKb += repo.size;
    }

    const total = Math.max(repos.length, 1);
    return {
      total: repos.length,
      pub,
      priv,
      archived,
      forks,
      stars,
      sizeKb,
      pctPub: (pub / total) * 100,
      pctPriv: (priv / total) * 100,
      pctForks: (forks / total) * 100,
      pctArchived: (archived / total) * 100,
    };
  }, [repos]);

  return (
    <div className="telemetry-bar shrink-0 border-b border-hairline bg-surface/60">
      <div className="flex min-h-11 items-center justify-between gap-4 px-4 py-2.5 sm:h-11 sm:py-0">
        {/* Horizontally scrollable on small devices with comfortable mobile text size */}
        <div className="flex min-w-0 items-center gap-3 overflow-x-auto whitespace-nowrap font-mono text-xs tabular-nums text-muted-foreground sm:gap-2.5 sm:text-[11px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <span className="font-semibold text-foreground">
            {shownCount === metrics.total
              ? `${metrics.total} repos`
              : `${shownCount} / ${metrics.total} repos`}
          </span>
          <span className="text-border">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent-op" />
            {metrics.pub} pub
          </span>
          <span className="text-border">/</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-foreground/70" />
            {metrics.priv} priv
          </span>
          <span className="text-border">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
            {metrics.forks} fork
          </span>
          <span className="text-border">·</span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-warn-op" />
            {metrics.archived} arch
          </span>
          <span className="text-border">·</span>
          <span>{formatCompactNumber(metrics.stars)} ★</span>
          <span className="text-border">·</span>
          <span>{formatBytesFromKb(metrics.sizeKb)}</span>
          {rateLimit && (
            <>
              <span className="text-border">·</span>
              <span
                className={
                  rateLimit.remaining < 200
                    ? "text-danger-op"
                    : "text-muted-foreground/80"
                }
                title={
                  rateLimit.resetAt
                    ? `GitHub API resets at ${new Date(rateLimit.resetAt).toLocaleTimeString()}`
                    : "GitHub API rate limit"
                }
              >
                {rateLimit.remaining.toLocaleString()}/
                {rateLimit.limit.toLocaleString()} API
              </span>
            </>
          )}
        </div>

        {/* 4px segmented proportional ratio bar */}
        <div
          className="hidden h-1.5 w-44 shrink-0 overflow-hidden rounded-full bg-muted sm:flex"
          title={`Public ${metrics.pub} · Private ${metrics.priv} · Forks ${metrics.forks} · Archived ${metrics.archived}`}
        >
          <div
            className="h-full bg-accent-op transition-all duration-300"
            style={{ width: `${metrics.pctPub}%` }}
          />
          <div
            className="h-full bg-foreground/70 transition-all duration-300"
            style={{ width: `${metrics.pctPriv}%` }}
          />
          <div
            className="h-full bg-sky-400 transition-all duration-300"
            style={{ width: `${metrics.pctForks}%` }}
          />
          <div
            className="h-full bg-warn-op transition-all duration-300"
            style={{ width: `${metrics.pctArchived}%` }}
          />
        </div>
      </div>

      {/* Full-width hairline ratio bar on mobile */}
      <div className="flex h-0.5 w-full overflow-hidden bg-muted sm:hidden">
        <div
          className="h-full bg-accent-op transition-all duration-300"
          style={{ width: `${metrics.pctPub}%` }}
        />
        <div
          className="h-full bg-foreground/70 transition-all duration-300"
          style={{ width: `${metrics.pctPriv}%` }}
        />
        <div
          className="h-full bg-sky-400 transition-all duration-300"
          style={{ width: `${metrics.pctForks}%` }}
        />
        <div
          className="h-full bg-warn-op transition-all duration-300"
          style={{ width: `${metrics.pctArchived}%` }}
        />
      </div>
    </div>
  );
}
