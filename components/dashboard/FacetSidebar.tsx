"use client";

import {
  Archive,
  CircleSlash,
  Clock,
  Download,
  FileWarning,
  GitFork,
  Globe,
  HardDrive,
  Layers,
  Lock,
  LogOut,
  RefreshCw,
  ShieldOff,
  X,
} from "lucide-react";
import { ModeToggle } from "@/components/ModeToggle";
import { getLanguageColor } from "@/lib/language-colors";
import type { RepoPreset, RepoSort } from "@/hooks/useRepoFilters";

interface FacetSidebarProps {
  preset: RepoPreset;
  language: string;
  sortBy?: RepoSort;
  presetCounts: Record<RepoPreset, number>;
  languageFacets: [string, number][];
  totalRepos: number;
  refreshing?: boolean;
  onSelectPreset: (preset: RepoPreset) => void;
  onSelectLanguage: (lang: string) => void;
  onChangeSort?: (sort: RepoSort) => void;
  onRefresh?: () => void;
  onExport?: () => void;
  onSignOut?: () => void;
  onCloseMobile?: () => void;
  className?: string;
}

const PRESETS: {
  id: RepoPreset;
  label: string;
  icon: typeof Layers;
}[] = [
  { id: "all", label: "All repositories", icon: Layers },
  { id: "stale", label: "Stale (> 1 yr)", icon: Clock },
  { id: "zero-star-forks", label: "0-star forks", icon: GitFork },
  { id: "heavy", label: "Heavy (> 50 MB)", icon: HardDrive },
  { id: "empty", label: "Empty (0 KB)", icon: CircleSlash },
  { id: "portfolio-gaps", label: "Portfolio gaps", icon: FileWarning },
  { id: "read-only", label: "Read-only", icon: ShieldOff },
  { id: "archived", label: "Archived", icon: Archive },
  { id: "public", label: "Public", icon: Globe },
  { id: "private", label: "Private", icon: Lock },
];

export function FacetSidebar({
  preset,
  language,
  sortBy,
  presetCounts,
  languageFacets,
  totalRepos,
  refreshing = false,
  onSelectPreset,
  onSelectLanguage,
  onChangeSort,
  onRefresh,
  onExport,
  onSignOut,
  onCloseMobile,
  className = "",
}: FacetSidebarProps) {
  const maxLangCount = languageFacets[0]?.[1] ?? 1;

  return (
    <aside
      className={`workbench-scroll flex w-64 shrink-0 flex-col gap-6 overflow-y-auto border-r border-hairline bg-surface p-3.5 md:w-56 md:bg-surface/40 md:p-3 ${className}`}
    >
      {/* Mobile drawer header */}
      {onCloseMobile && (
        <div className="flex items-center justify-between border-b border-hairline pb-3">
          <span className="font-mono text-xs font-semibold tracking-tight text-foreground">
            Filters &amp; Sort
          </span>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close filters"
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Sort selector inside mobile drawer */}
      {onChangeSort && sortBy && (
        <div className="md:hidden">
          <label
            htmlFor="mobile-sort-select"
            className="mb-2 block px-1 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground"
          >
            Sort by
          </label>
          <select
            id="mobile-sort-select"
            value={sortBy}
            onChange={(e) => onChangeSort(e.target.value as RepoSort)}
            className="h-9 w-full rounded-md border border-hairline bg-canvas px-3 font-mono text-xs text-foreground outline-none focus:border-accent-op/60 focus:ring-2 focus:ring-accent-op/20"
          >
            <option value="pushed">Last pushed</option>
            <option value="size">Largest size</option>
            <option value="stars">Most stars</option>
            <option value="created">Newest created</option>
            <option value="name">Name (A–Z)</option>
          </select>
        </div>
      )}

      <div>
        <p className="mb-2 px-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Cleanup Presets
        </p>
        <nav className="flex flex-col gap-0.5">
          {PRESETS.map(({ id, label, icon: Icon }) => {
            const active = preset === id;
            const count = presetCounts[id];
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onSelectPreset(id);
                  onCloseMobile?.();
                }}
                className={`group flex h-8.5 items-center justify-between rounded-md px-2.5 text-xs transition-colors md:h-8 md:px-2 ${
                  active
                    ? "bg-accent font-medium text-foreground"
                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <Icon
                    className={`h-3.5 w-3.5 shrink-0 ${
                      active ? "text-accent-op" : "opacity-70"
                    }`}
                  />
                  <span className="truncate">{label}</span>
                </span>
                <span className="font-mono text-[10px] tabular-nums opacity-70">
                  {count}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {languageFacets.length > 0 && (
        <div>
          <div className="mb-2 flex items-center justify-between px-2">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Languages
            </p>
            {language !== "all" && (
              <button
                type="button"
                onClick={() => {
                  onSelectLanguage("all");
                  onCloseMobile?.();
                }}
                className="font-mono text-[10px] text-accent-op hover:underline"
              >
                clear
              </button>
            )}
          </div>
          <div className="flex flex-col gap-0.5">
            {languageFacets.map(([lang, count]) => {
              const active = language === lang;
              const pct = Math.max(8, (count / maxLangCount) * 100);
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => {
                    onSelectLanguage(active ? "all" : lang);
                    onCloseMobile?.();
                  }}
                  className={`relative flex h-8 items-center justify-between overflow-hidden rounded-md px-2.5 text-xs transition-colors md:h-7 md:px-2 ${
                    active
                      ? "bg-accent font-medium text-foreground"
                      : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-2 truncate">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: getLanguageColor(lang) }}
                    />
                    <span className="truncate">{lang}</span>
                  </span>
                  <span className="relative z-10 font-mono text-[10px] tabular-nums opacity-70">
                    {count}
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 opacity-[0.06] transition-all"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: getLanguageColor(lang),
                    }}
                  />
                </button>
              );
            })}
          </div>
          {totalRepos > 0 && (
            <p className="mt-4 hidden px-2 font-mono text-[10px] leading-relaxed text-muted-foreground/70 md:block">
              Tips: <span className="kbd">j</span> <span className="kbd">k</span>{" "}
              move · <span className="kbd">x</span> select ·{" "}
              <span className="kbd">Shift</span>+click range
            </p>
          )}
        </div>
      )}

      {/* Mobile drawer footer: Refresh, Export, Theme & Logout */}
      {onCloseMobile && (
        <div className="mt-auto space-y-2 border-t border-hairline pt-4">
          <div className="grid grid-cols-2 gap-2">
            {onRefresh && (
              <button
                type="button"
                disabled={refreshing}
                onClick={() => {
                  onRefresh();
                  onCloseMobile();
                }}
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-hairline bg-canvas px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
                />
                <span>Refresh</span>
              </button>
            )}
            {onExport && (
              <button
                type="button"
                onClick={() => {
                  onExport();
                  onCloseMobile();
                }}
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-hairline bg-canvas px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Export</span>
              </button>
            )}
          </div>

          <div className="flex items-center justify-between gap-2 rounded-md border border-hairline bg-canvas px-3 py-2">
            <span className="text-xs font-medium text-muted-foreground">
              Theme
            </span>
            <ModeToggle />
          </div>

          {onSignOut && (
            <button
              type="button"
              onClick={() => {
                onCloseMobile();
                onSignOut();
              }}
              className="flex h-9 w-full items-center justify-center gap-2 rounded-md border border-danger-op/30 bg-danger-op/10 px-3 text-xs font-medium text-danger-op transition-colors hover:bg-danger-op/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign out</span>
            </button>
          )}
        </div>
      )}
    </aside>
  );
}
