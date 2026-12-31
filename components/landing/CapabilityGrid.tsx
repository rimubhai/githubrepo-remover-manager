import { RailSection } from "./RailSection";

export function CapabilityGrid() {
  return (
    <RailSection index="01" label="Capabilities" withHatchDivider>
      <div className="mb-8 max-w-2xl">
        <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
          Engineered for fleet hygiene, not single-repo chores.
        </h2>
      </div>

      {/* Seamless hairline gap-px grid — zero rounded icon boxes */}
      <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline md:grid-cols-2 lg:grid-cols-3">
        {/* 1. Keyboard Navigation */}
        <div className="flex flex-col justify-between gap-6 bg-canvas p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 rounded-md border border-hairline bg-surface p-3.5 font-mono text-[11px] text-muted-foreground">
            <span className="kbd">j</span>
            <span className="kbd">k</span>
            <span>move</span>
            <span className="text-border">·</span>
            <span className="kbd">x</span>
            <span>select</span>
            <span className="text-border">·</span>
            <span className="kbd">⇧</span>
            <span>range</span>
            <span className="text-border">·</span>
            <span className="kbd">Esc</span>
            <span>clear</span>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight">
              Keyboard-first triage
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Navigate rows, toggle selection, and trigger bulk mutations
              without touching the trackpad.
            </p>
          </div>
        </div>

        {/* 2. Mirror Backup Script */}
        <div className="flex flex-col justify-between gap-6 bg-canvas p-5 sm:p-6">
          <div className="rounded-md border border-hairline bg-surface p-3.5 font-mono text-[11px] leading-relaxed">
            <div className="mb-1.5 flex items-center justify-between text-[10px] text-muted-foreground">
              <span>backup-repos.sh</span>
              <span className="rounded bg-accent-soft px-1.5 py-0.5 text-accent-op">
                .sh
              </span>
            </div>
            <p className="truncate text-foreground">
              git clone --mirror github.com/rimubhai/...
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight">
              Zero-server mirror backups
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Download a ready-to-run bare clone script directly from the delete
              dialog before executing.
            </p>
          </div>
        </div>

        {/* 3. Optimistic Mutations + Undo */}
        <div className="flex flex-col justify-between gap-6 bg-canvas p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2 rounded-md border border-hairline bg-surface p-3.5 font-mono text-[11px]">
            <div className="flex items-center gap-2">
              <span className="rounded bg-muted px-1.5 py-0.5 text-muted-foreground">
                priv
              </span>
              <span className="text-muted-foreground">→</span>
              <span className="rounded bg-accent-soft px-1.5 py-0.5 text-accent-op">
                pub
              </span>
            </div>
            <span className="rounded border border-hairline bg-canvas px-2 py-0.5 text-[10px] font-medium text-foreground">
              Undo
            </span>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight">
              Optimistic UI with rollback
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Visibility and archive toggles apply instantly with per-row error
              rollback and one-click Undo toasts.
            </p>
          </div>
        </div>

        {/* 4. Staged Blast-Radius Guard */}
        <div className="flex flex-col justify-between gap-6 bg-canvas p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 rounded-md border border-danger-op/30 bg-danger-op/[0.06] p-3.5 font-mono text-[11px] tabular-nums">
            <span className="font-semibold text-danger-op">142 MB</span>
            <span className="text-muted-foreground">reclaimed</span>
            <span className="text-border">·</span>
            <span className="text-warn-op">1 starred flagged</span>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight">
              Staged blast-radius guard
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Review every target, reclaimed storage, and star warnings with a
              copy-assisted typed confirmation.
            </p>
          </div>
        </div>

        {/* 5. Virtualized 1,000+ Scale */}
        <div className="flex flex-col justify-between gap-6 bg-canvas p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-hairline bg-surface p-3.5 font-mono text-[11px] tabular-nums">
            <span className="text-foreground font-medium">1,000 repos</span>
            <span className="text-accent-op">~24 DOM nodes</span>
            <span className="text-[10px] text-muted-foreground">
              @tanstack/virtual
            </span>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight">
              Virtualized at scale
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Instant filtering, sorting, and range selection stay smooth even
              on massive organizations.
            </p>
          </div>
        </div>

        {/* 6. Extensible Fleet Actions */}
        <div className="flex flex-col justify-between gap-6 bg-canvas p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-1.5 rounded-md border border-hairline bg-surface p-3.5 font-mono text-[10.5px]">
            <span className="rounded bg-accent-soft px-2 py-0.5 text-accent-op">
              Visibility
            </span>
            <span className="rounded bg-accent-soft px-2 py-0.5 text-accent-op">
              Archive
            </span>
            <span className="rounded bg-accent-soft px-2 py-0.5 text-accent-op">
              Delete
            </span>
            <span className="rounded border border-hairline px-2 py-0.5 text-muted-foreground">
              Topics · next
            </span>
            <span className="rounded border border-hairline px-2 py-0.5 text-muted-foreground">
              Fork sync · next
            </span>
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-tight">
              Modular fleet operations
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              Unified Zod-validated API guard and bounded concurrency pool built
              to grow with every bulk action.
            </p>
          </div>
        </div>
      </div>
    </RailSection>
  );
}
