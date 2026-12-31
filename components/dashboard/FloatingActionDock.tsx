"use client";

import { Archive, Globe, Lock, Trash2, X } from "lucide-react";

interface FloatingActionDockProps {
  count: number;
  disabled?: boolean;
  onMakePublic: () => void;
  onMakePrivate: () => void;
  onArchive: () => void;
  onDelete: () => void;
  onClear: () => void;
  simulated?: boolean;
}

export function FloatingActionDock({
  count,
  disabled = false,
  onMakePublic,
  onMakePrivate,
  onArchive,
  onDelete,
  onClear,
  simulated = false,
}: FloatingActionDockProps) {
  if (count === 0) return null;

  return (
    <div
      role="region"
      aria-label="Bulk actions"
      className={`${
        simulated
          ? "relative w-full border-t border-hairline bg-surface/95"
          : "fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-surface/95 shadow-[0_-8px_24px_oklch(0_0_0/12%)] backdrop-blur-md"
      } animate-in slide-in-from-bottom-2 duration-150`}
    >
      <div className="mx-auto flex w-full max-w-full flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
        {/* Left: selection status + clear */}
        <div className="flex shrink-0 items-center gap-2">
          <span className="inline-flex h-8 items-center gap-1.5 rounded-md border border-accent-op/30 bg-accent-soft px-2.5 font-mono text-xs font-semibold text-accent-op tabular-nums">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-op" />
            <span>
              {count}{" "}
              <span className="hidden sm:inline">
                {count === 1 ? "selected" : "selected"}
              </span>
            </span>
          </span>

          <button
            type="button"
            onClick={onClear}
            aria-label="Clear selection"
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-transparent px-2 text-xs font-medium text-muted-foreground transition-colors hover:border-hairline hover:bg-muted hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Clear</span>
            <span className="kbd hidden lg:inline-flex">Esc</span>
          </button>
        </div>

        {/* Right: color-coded semantic actions (never clips at any width) */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            disabled={disabled}
            onClick={onMakePublic}
            aria-label="Make Public"
            title="Make selected repositories Public (U)"
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-accent-op/30 bg-accent-soft/70 px-2.5 text-xs font-medium text-accent-op transition-colors hover:bg-accent-soft disabled:opacity-50"
          >
            <Globe className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Public</span>
            <span className="kbd hidden border-accent-op/25 bg-canvas/80 text-accent-op lg:inline-flex">
              U
            </span>
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={onMakePrivate}
            aria-label="Make Private"
            title="Make selected repositories Private (P)"
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-sky-500/30 bg-sky-500/10 px-2.5 text-xs font-medium text-sky-600 transition-colors hover:bg-sky-500/15 disabled:opacity-50 dark:text-sky-400"
          >
            <Lock className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Private</span>
            <span className="kbd hidden border-sky-500/25 bg-canvas/80 text-sky-600 lg:inline-flex dark:text-sky-400">
              P
            </span>
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={onArchive}
            aria-label="Archive"
            title="Archive or unarchive selected repositories (A)"
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border border-warn-op/30 bg-warn-op/10 px-2.5 text-xs font-medium text-warn-op transition-colors hover:bg-warn-op/15 disabled:opacity-50"
          >
            <Archive className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline">Archive</span>
            <span className="kbd hidden border-warn-op/25 bg-canvas/80 text-warn-op lg:inline-flex">
              A
            </span>
          </button>

          <button
            type="button"
            disabled={disabled}
            onClick={onDelete}
            aria-label="Delete selected"
            title="Stage selected repositories for deletion (Backspace)"
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md bg-danger-op px-3 text-xs font-medium text-white shadow-xs transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Trash2 className="h-3.5 w-3.5 shrink-0" />
            <span>Delete</span>
            <span className="hidden rounded border border-white/25 px-1 font-mono text-[9px] lg:inline">
              ⌫
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
