"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { Check } from "lucide-react";
import { RepoRow } from "./RepoRow";
import type { GitHubRepo } from "@/types/github";

interface RepoTableProps {
  repos: GitHubRepo[];
  selectedSet: Set<string>;
  activeIndex: number;
  pendingSet: Set<string>;
  allFilteredSelected: boolean;
  onToggleAll: () => void;
  onToggleSelect: (fullName: string, index: number, shiftKey: boolean) => void;
  onInspect: (repo: GitHubRepo, index: number) => void;
  onResetFilters: () => void;
}

const DESKTOP_ROW_HEIGHT = 44;
const MOBILE_ROW_HEIGHT = 76;

export function RepoTable({
  repos,
  selectedSet,
  activeIndex,
  pendingSet,
  allFilteredSelected,
  onToggleAll,
  onToggleSelect,
  onInspect,
  onResetFilters,
}: RepoTableProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const rowHeight = isMobile ? MOBILE_ROW_HEIGHT : DESKTOP_ROW_HEIGHT;

  const maxSizeKb = useMemo(() => {
    let max = 1;
    for (const repo of repos) {
      if (repo.size > max) max = repo.size;
    }
    return max;
  }, [repos]);

  const virtualizer = useVirtualizer({
    count: repos.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => rowHeight,
    overscan: 10,
  });

  // Re-measure when switching between mobile two-line and desktop single-line rows
  useEffect(() => {
    virtualizer.measure();
  }, [rowHeight, virtualizer]);

  useEffect(() => {
    if (activeIndex >= 0 && activeIndex < repos.length) {
      virtualizer.scrollToIndex(activeIndex, { align: "auto" });
    }
  }, [activeIndex, repos.length, virtualizer]);

  if (repos.length === 0) {
    return (
      <div className="pattern-dots flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
        <p className="text-base font-medium md:text-sm">
          No repositories match this view
        </p>
        <p className="text-sm text-muted-foreground md:text-xs">
          Adjust your search query, preset, or language filter.
        </p>
        <button
          type="button"
          onClick={onResetFilters}
          className="mt-1 rounded-md border border-hairline bg-surface px-4 py-2 text-sm font-medium transition-colors hover:bg-accent md:px-3 md:py-1.5 md:text-xs"
        >
          Reset filters
        </button>
      </div>
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {/* Sticky table header */}
      <div className="flex h-11 shrink-0 items-center gap-3.5 border-b border-hairline bg-surface/80 px-4 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground md:h-9 md:gap-3 md:text-[10px]">
        <button
          type="button"
          onClick={onToggleAll}
          aria-label={
            allFilteredSelected
              ? "Deselect all visible repositories"
              : "Select all visible repositories"
          }
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md hover:bg-muted md:h-6 md:w-6 md:rounded-sm"
        >
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-[5px] border transition-colors md:h-4 md:w-4 md:rounded-[4px] ${
              allFilteredSelected
                ? "border-accent-op bg-accent-op text-canvas"
                : "border-input bg-canvas"
            }`}
          >
            {allFilteredSelected && (
              <Check className="h-3.5 w-3.5 stroke-[2.75] md:h-3 md:w-3" />
            )}
          </span>
        </button>
        <div className="min-w-0 flex-1">Repository</div>
        <div className="hidden w-20 shrink-0 md:block">Access</div>
        <div className="hidden w-28 shrink-0 lg:block">Language</div>
        <div className="hidden w-14 shrink-0 text-right xl:block">Stars</div>
        <div className="hidden w-28 shrink-0 text-right md:block">Size</div>
        <div className="w-16 shrink-0 text-right">Pushed</div>
      </div>

      {/* Virtualized rows */}
      <div
        ref={parentRef}
        role="table"
        aria-label="GitHub repositories"
        className="workbench-scroll min-h-0 flex-1 overflow-y-auto pb-24"
      >
        <div
          style={{
            height: `${virtualizer.getTotalSize()}px`,
            width: "100%",
            position: "relative",
          }}
        >
          {virtualizer.getVirtualItems().map((virtualRow) => {
            const repo = repos[virtualRow.index];
            if (!repo) return null;
            return (
              <RepoRow
                key={repo.id}
                repo={repo}
                index={virtualRow.index}
                selected={selectedSet.has(repo.full_name)}
                active={activeIndex === virtualRow.index}
                pending={pendingSet.has(repo.full_name)}
                maxSizeKb={maxSizeKb}
                onToggleSelect={onToggleSelect}
                onInspect={onInspect}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: `${virtualRow.size}px`,
                  transform: `translateY(${virtualRow.start}px)`,
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
