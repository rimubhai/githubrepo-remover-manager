"use client";

import { useState } from "react";
import { RailSection } from "./RailSection";

function formatDuration(seconds: number): string {
  if (seconds < 60) return `~${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return secs > 0 ? `~${mins}m ${secs}s` : `~${mins}m`;
}

export function ClickDeltaCalculator() {
  const [repoCount, setRepoCount] = useState(40);

  const nativeClicks = repoCount * 6;
  const nativeSeconds = repoCount * 20;
  const workbenchActions = 4;
  const workbenchSeconds = 12;

  const nativeBarPct = Math.min(100, (repoCount / 200) * 100);
  const workbenchBarPct = Math.max(2, (workbenchSeconds / Math.max(nativeSeconds, 1)) * nativeBarPct);

  return (
    <RailSection index="03" label="Click Delta">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
            Stop spending your evening inside Settings → Danger Zone.
          </h2>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
          <span className="text-muted-foreground">Cleanup size:</span>
          <span className="rounded border border-hairline bg-surface px-2.5 py-1 font-semibold text-accent-op">
            {repoCount} repos
          </span>
        </div>
      </div>

      <div className="instrument-frame overflow-hidden rounded-lg">
        {/* Slider control with subtle dot matrix */}
        <div className="pattern-dots border-b border-hairline bg-surface/60 px-5 py-4">
          <div className="mb-2 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-wider text-muted-foreground">
            <span>5 repos</span>
            <span>Drag to estimate cleanup cost</span>
            <span>200 repos</span>
          </div>
          <input
            type="range"
            min={5}
            max={200}
            step={5}
            value={repoCount}
            onChange={(e) => setRepoCount(Number(e.target.value))}
            aria-label="Number of repositories to clean up"
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-hairline-strong accent-[var(--accent-op)]"
          />
        </div>

        {/* Comparison split */}
        <div className="grid grid-cols-1 divide-y divide-hairline md:grid-cols-2 md:divide-x md:divide-y-0">
          <div className="bg-canvas p-5 sm:p-6">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="uppercase tracking-wider text-muted-foreground">
                Native GitHub UI
              </span>
              <span className="text-danger-op">manual</span>
            </div>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-2 font-mono tabular-nums">
              <span className="text-2xl font-semibold text-foreground sm:text-3xl">
                {nativeClicks.toLocaleString()}
                <span className="ml-1.5 text-xs font-normal text-muted-foreground">
                  clicks
                </span>
              </span>
              <span className="text-sm text-danger-op">
                {formatDuration(nativeSeconds)}
              </span>
            </div>
            <p className="mt-2 font-mono text-[11px] text-muted-foreground">
              {repoCount} typed repo names · 6 clicks each
            </p>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-danger-op transition-all duration-150"
                style={{ width: `${nativeBarPct}%` }}
              />
            </div>
          </div>

          <div className="bg-accent-soft/40 p-5 sm:p-6">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="uppercase tracking-wider text-accent-op">
                Repo Manager
              </span>
              <span className="text-accent-op">batched</span>
            </div>
            <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-2 font-mono tabular-nums">
              <span className="text-2xl font-semibold text-foreground sm:text-3xl">
                {workbenchActions}
                <span className="ml-1.5 text-xs font-normal text-muted-foreground">
                  actions
                </span>
              </span>
              <span className="text-sm text-accent-op">
                {formatDuration(workbenchSeconds)}
              </span>
            </div>
            <p className="mt-2 font-mono text-[11px] text-muted-foreground">
              1 preset · 1 backup.sh · 1 copy-paste confirm
            </p>
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-accent-op transition-all duration-150"
                style={{ width: `${workbenchBarPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </RailSection>
  );
}
