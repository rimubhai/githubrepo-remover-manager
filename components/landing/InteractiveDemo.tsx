"use client";

import { useMemo, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { toast } from "next-toast";
import { RepoRow } from "@/components/dashboard/RepoRow";
import { FloatingActionDock } from "@/components/dashboard/FloatingActionDock";
import { BulkDeleteDialog } from "@/components/dashboard/BulkDeleteDialog";
import { getAgeInDays, STALE_DAYS_THRESHOLD } from "@/lib/language-colors";
import type { GitHubRepo } from "@/types/github";

const daysAgo = (days: number) =>
  new Date(Date.now() - days * 86_400_000).toISOString();

const MOCK_REPOS: GitHubRepo[] = [
  {
    id: 1,
    name: "next-toast",
    full_name: "rimubhai/next-toast",
    description: "Tiny toast notifications for React and Next.js",
    private: false,
    fork: false,
    archived: false,
    html_url: "https://github.com/rimubhai/next-toast",
    stargazers_count: 142,
    forks_count: 18,
    watchers_count: 142,
    open_issues_count: 2,
    language: "TypeScript",
    size: 1420,
    created_at: daysAgo(210),
    updated_at: daysAgo(2),
    pushed_at: daysAgo(2),
  },
  {
    id: 2,
    name: "shadcn-ui-fork",
    full_name: "rimubhai/shadcn-ui-fork",
    description: "0-star fork from an old PR experiment",
    private: false,
    fork: true,
    archived: false,
    html_url: "https://github.com",
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    open_issues_count: 0,
    language: "TypeScript",
    size: 29400,
    created_at: daysAgo(620),
    updated_at: daysAgo(490),
    pushed_at: daysAgo(490),
  },
  {
    id: 3,
    name: "old-portfolio-2022",
    full_name: "rimubhai/old-portfolio-2022",
    description: "Heavy deprecated static portfolio with video assets",
    private: false,
    fork: false,
    archived: false,
    html_url: "https://github.com",
    stargazers_count: 1,
    forks_count: 0,
    watchers_count: 1,
    open_issues_count: 0,
    language: "JavaScript",
    size: 421888, // ~412 MB
    created_at: daysAgo(1240),
    updated_at: daysAgo(580),
    pushed_at: daysAgo(580),
  },
  {
    id: 4,
    name: "tailwind-fork-old",
    full_name: "rimubhai/tailwind-fork-old",
    description: "Stale 0-star fork with no commits ahead",
    private: false,
    fork: true,
    archived: false,
    html_url: "https://github.com",
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    open_issues_count: 0,
    language: "CSS",
    size: 18400,
    created_at: daysAgo(710),
    updated_at: daysAgo(520),
    pushed_at: daysAgo(520),
  },
  {
    id: 5,
    name: "edge-kv-worker",
    full_name: "rimubhai/edge-kv-worker",
    description: "Private rate limiter running on edge workers",
    private: true,
    fork: false,
    archived: false,
    html_url: "https://github.com",
    stargazers_count: 0,
    forks_count: 0,
    watchers_count: 0,
    open_issues_count: 1,
    language: "Rust",
    size: 4820,
    created_at: daysAgo(90),
    updated_at: daysAgo(6),
    pushed_at: daysAgo(6),
  },
];

export function InteractiveDemo() {
  const [repos, setRepos] = useState<GitHubRepo[]>(MOCK_REPOS);
  const [selected, setSelected] = useState<Set<string>>(
    () => new Set(["rimubhai/shadcn-ui-fork", "rimubhai/old-portfolio-2022"])
  );
  const [dialogOpen, setDialogOpen] = useState(false);
  const lastIdxRef = useRef<number | null>(null);

  const maxSizeKb = useMemo(
    () => Math.max(1, ...repos.map((r) => r.size)),
    [repos]
  );

  const selectedRepos = useMemo(
    () => repos.filter((r) => selected.has(r.full_name)),
    [repos, selected]
  );

  const zeroStarForks = useMemo(
    () => repos.filter((r) => r.fork && r.stargazers_count === 0),
    [repos]
  );

  const staleRepos = useMemo(
    () =>
      repos.filter(
        (r) =>
          !r.archived &&
          getAgeInDays(r.pushed_at ?? r.updated_at) >= STALE_DAYS_THRESHOLD
      ),
    [repos]
  );

  const toggleSelect = (
    fullName: string,
    index: number,
    shiftKey: boolean
  ) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (
        shiftKey &&
        lastIdxRef.current !== null &&
        lastIdxRef.current !== index
      ) {
        const start = Math.min(lastIdxRef.current, index);
        const end = Math.max(lastIdxRef.current, index);
        const shouldSelect = !prev.has(fullName);
        for (let i = start; i <= end; i += 1) {
          const item = repos[i];
          if (!item) continue;
          if (shouldSelect) next.add(item.full_name);
          else next.delete(item.full_name);
        }
      } else {
        if (next.has(fullName)) next.delete(fullName);
        else next.add(fullName);
      }
      return next;
    });
    lastIdxRef.current = index;
  };

  const applyPreset = (targets: GitHubRepo[], label: string) => {
    setSelected(new Set(targets.map((r) => r.full_name)));
    if (targets.length > 0) {
      toast.info(`Selected ${targets.length} ${label}`, { duration: 1600 });
    }
  };

  const handleBulkVisibility = (isPrivate: boolean) => {
    setRepos((prev) =>
      prev.map((r) =>
        selected.has(r.full_name) ? { ...r, private: isPrivate } : r
      )
    );
    toast.success(
      `Sandbox: marked ${selected.size} as ${isPrivate ? "Private" : "Public"}`,
      { duration: 2000 }
    );
  };

  const handleBulkArchive = () => {
    const allArchived = selectedRepos.every((r) => r.archived);
    setRepos((prev) =>
      prev.map((r) =>
        selected.has(r.full_name) ? { ...r, archived: !allArchived } : r
      )
    );
    toast.success(
      `Sandbox: ${allArchived ? "unarchived" : "archived"} ${selected.size} repos`,
      { duration: 2000 }
    );
  };

  const handleSimulateDelete = async () => {
    const count = selected.size;
    setRepos((prev) => prev.filter((r) => !selected.has(r.full_name)));
    setSelected(new Set());
    toast.success(`Sandbox: simulated deleting ${count} repos`, {
      description: "No real repositories were touched.",
      duration: 2600,
    });
  };

  const resetDemo = () => {
    setRepos(MOCK_REPOS);
    setSelected(
      new Set(["rimubhai/shadcn-ui-fork", "rimubhai/old-portfolio-2022"])
    );
    toast.info("Sandbox reset", { duration: 1500 });
  };

  return (
    <div id="sandbox" className="scroll-mt-20">
      <div className="instrument-frame overflow-hidden rounded-lg">
        {/* Welded telemetry header bar */}
        <div className="telemetry-bar flex flex-wrap items-center justify-between gap-2 border-b border-hairline px-4 py-2 font-mono text-[11px] text-muted-foreground">
          <div className="flex flex-wrap items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-op" />
            <span className="font-semibold text-foreground">
              SANDBOX · rimubhai
            </span>
            <span className="hidden text-border sm:inline">│</span>
            <span className="hidden sm:inline">STATELESS JWE</span>
            <span className="hidden text-border sm:inline">·</span>
            <span className="hidden sm:inline">AES-256-GCM</span>
            <span className="hidden text-border md:inline">·</span>
            <span className="hidden md:inline">0 DB</span>
            <span className="hidden text-border md:inline">·</span>
            <span className="hidden md:inline">50/BATCH</span>
          </div>
          <button
            type="button"
            onClick={resetDemo}
            className="inline-flex items-center gap-1 text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>

        {/* One-click preset triggers */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline bg-surface/60 px-4 py-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => applyPreset(zeroStarForks, "0-star forks")}
              disabled={zeroStarForks.length === 0}
              className="rounded border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10.5px] font-medium text-foreground transition-colors hover:border-accent-op/60 hover:text-accent-op disabled:opacity-40"
            >
              Select 0-star forks ({zeroStarForks.length})
            </button>
            <button
              type="button"
              onClick={() => applyPreset(staleRepos, "stale repos")}
              disabled={staleRepos.length === 0}
              className="rounded border border-hairline bg-canvas px-2.5 py-1 font-mono text-[10.5px] font-medium text-foreground transition-colors hover:border-accent-op/60 hover:text-accent-op disabled:opacity-40"
            >
              Select stale &gt;1y ({staleRepos.length})
            </button>
          </div>
          <span className="hidden font-mono text-[10px] uppercase tracking-wider text-muted-foreground sm:inline">
            Shift+Click range · Safe mock data
          </span>
        </div>

        {/* Interactive rows */}
        <div className="bg-canvas">
          {repos.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-3 py-14 text-xs text-muted-foreground">
              <p>All sandbox repos cleaned up.</p>
              <button
                type="button"
                onClick={resetDemo}
                className="rounded-md border border-hairline bg-surface px-3 py-1.5 font-medium text-foreground hover:bg-muted"
              >
                Restore mock repos
              </button>
            </div>
          ) : (
            repos.map((repo, idx) => (
              <RepoRow
                key={repo.id}
                repo={repo}
                index={idx}
                selected={selected.has(repo.full_name)}
                active={false}
                pending={false}
                maxSizeKb={maxSizeKb}
                onToggleSelect={toggleSelect}
                onInspect={() => toggleSelect(repo.full_name, idx, false)}
              />
            ))
          )}
        </div>

        {/* Flush bottom action bar reusing the real dashboard component */}
        <FloatingActionDock
          count={selected.size}
          simulated
          onMakePublic={() => handleBulkVisibility(false)}
          onMakePrivate={() => handleBulkVisibility(true)}
          onArchive={handleBulkArchive}
          onDelete={() => setDialogOpen(true)}
          onClear={() => setSelected(new Set())}
        />
      </div>

      <BulkDeleteDialog
        open={dialogOpen}
        repos={selectedRepos}
        deleting={false}
        onOpenChange={setDialogOpen}
        onConfirm={handleSimulateDelete}
      />
    </div>
  );
}
