"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Download,
  LogOut,
  PanelLeft,
  RefreshCw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { toast } from "next-toast";
import { signOut } from "@/lib/auth-client";
import { ModeToggle } from "@/components/ModeToggle";
import { Button } from "@/components/ui/button";
import { useRepoFilters, type RepoSort } from "@/hooks/useRepoFilters";
import { useRepoSelection } from "@/hooks/useRepoSelection";
import { useRepoMutations } from "@/hooks/useRepoMutations";
import { TelemetryRibbon } from "./TelemetryRibbon";
import { FacetSidebar } from "./FacetSidebar";
import { RepoTable } from "./RepoTable";
import { RepoInspector } from "./RepoInspector";
import { FloatingActionDock } from "./FloatingActionDock";
import { BulkDeleteDialog } from "./BulkDeleteDialog";
import type { RateLimitSnapshot } from "@/lib/github/batch";
import type { GitHubRepo } from "@/types/github";

interface DashboardShellProps {
  initialRepos: GitHubRepo[];
  userName: string;
  initialRateLimit?: RateLimitSnapshot | null;
  initialError?: string | null;
}

export function DashboardShell({
  initialRepos,
  userName,
  initialRateLimit = null,
  initialError = null,
}: DashboardShellProps) {
  const [repos, setRepos] = useState<GitHubRepo[]>(initialRepos);
  const [rateLimit, setRateLimit] = useState<RateLimitSnapshot | null>(
    initialRateLimit
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [inspectedRepoName, setInspectedRepoName] = useState<string | null>(
    null
  );
  const [deleteTargets, setDeleteTargets] = useState<string[]>([]);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (initialError) {
      toast.error("Sync issue", { description: initialError });
    }
  }, [initialError]);

  const filters = useRepoFilters(repos);
  const selection = useRepoSelection(filters.filteredRepos);
  const mutations = useRepoMutations({
    repos,
    setRepos,
    removeFromSelection: selection.removeFromSelection,
    onRateLimit: setRateLimit,
  });

  const inspectedRepo = useMemo(
    () => repos.find((r) => r.full_name === inspectedRepoName) ?? null,
    [repos, inspectedRepoName]
  );

  const deleteRepoObjects = useMemo(
    () => repos.filter((r) => deleteTargets.includes(r.full_name)),
    [repos, deleteTargets]
  );

  const openDeleteDialog = (targets: string[]) => {
    if (targets.length === 0) return;
    setDeleteTargets(targets);
    setDeleteOpen(true);
  };

  const handleConfirmDelete = async () => {
    const ok = await mutations.deleteRepos(deleteTargets);
    if (ok && inspectedRepoName && deleteTargets.includes(inspectedRepoName)) {
      setInspectedRepoName(null);
    }
    setDeleteTargets([]);
  };

  const handleExport = () => {
    const targets =
      selection.selectedCount > 0
        ? repos.filter((r) => selection.selectedSet.has(r.full_name))
        : filters.filteredRepos;

    if (targets.length === 0) {
      toast.info("Nothing to export");
      return;
    }

    const blob = new Blob([JSON.stringify(targets, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `github-repos-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${targets.length} repos`, {
      description: "Saved as JSON backup.",
      duration: 2400,
    });
  };

  const handleSignOut = async () => {
    await signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.success("Signed out");
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  // Global keyboard shortcuts for workbench power users
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (deleteOpen) return;

      if (e.key === "/" && !typing) {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      if (e.key === "Escape") {
        if (typing) {
          (target as HTMLElement).blur();
        } else if (mobileFiltersOpen) {
          setMobileFiltersOpen(false);
        } else if (inspectedRepoName) {
          setInspectedRepoName(null);
        } else if (selection.selectedCount > 0) {
          selection.clearSelection();
        }
        return;
      }

      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;

      const count = filters.filteredRepos.length;
      if (e.key === "j" && count > 0) {
        e.preventDefault();
        selection.setActiveIndex((prev) => Math.min(count - 1, prev + 1));
      } else if (e.key === "k" && count > 0) {
        e.preventDefault();
        selection.setActiveIndex((prev) => Math.max(0, prev <= 0 ? 0 : prev - 1));
      } else if (e.key === "x" && selection.activeIndex >= 0) {
        const repo = filters.filteredRepos[selection.activeIndex];
        if (repo) {
          e.preventDefault();
          selection.toggleOne(repo.full_name, selection.activeIndex, false);
        }
      } else if (e.key === "Enter" && selection.activeIndex >= 0) {
        const repo = filters.filteredRepos[selection.activeIndex];
        if (repo) {
          e.preventDefault();
          setInspectedRepoName(repo.full_name);
        }
      } else if (e.key.toLowerCase() === "p") {
        const targets =
          selection.selectedCount > 0
            ? selection.selectedList
            : inspectedRepoName
              ? [inspectedRepoName]
              : [];
        if (targets.length > 0) {
          e.preventDefault();
          void mutations.setVisibility(targets, true);
        }
      } else if (e.key.toLowerCase() === "u") {
        const targets =
          selection.selectedCount > 0
            ? selection.selectedList
            : inspectedRepoName
              ? [inspectedRepoName]
              : [];
        if (targets.length > 0) {
          e.preventDefault();
          void mutations.setVisibility(targets, false);
        }
      } else if (e.key.toLowerCase() === "a") {
        const targets =
          selection.selectedCount > 0
            ? selection.selectedList
            : inspectedRepoName
              ? [inspectedRepoName]
              : [];
        if (targets.length > 0) {
          e.preventDefault();
          const allArchived = targets.every(
            (name) => repos.find((r) => r.full_name === name)?.archived
          );
          void mutations.setArchived(targets, !allArchived);
        }
      } else if (
        (e.key === "Backspace" || e.key === "Delete") &&
        selection.selectedCount > 0
      ) {
        e.preventDefault();
        openDeleteDialog(selection.selectedList);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    deleteOpen,
    filters.filteredRepos,
    inspectedRepoName,
    mobileFiltersOpen,
    mutations,
    repos,
    selection,
  ]);

  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-canvas">
      {/* Compact Workbench Top Bar — spacious on mobile, razor-sharp h-8 on desktop */}
      <header className="flex h-14 shrink-0 items-center justify-between gap-2.5 border-b border-hairline bg-surface px-3.5 sm:h-13 sm:gap-3 sm:px-4">
        <div className="flex shrink-0 items-center gap-2">
          {/* Desktop sidebar toggle */}
          <button
            type="button"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label="Toggle filter sidebar"
            className="hidden h-8 w-8 items-center justify-center rounded-md border border-transparent text-muted-foreground transition-colors hover:border-hairline hover:bg-muted hover:text-foreground md:inline-flex"
          >
            <PanelLeft className="h-4 w-4" />
          </button>

          {/* Mobile filter drawer toggle */}
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            aria-label="Open filters"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-hairline bg-canvas text-foreground transition-colors hover:bg-muted md:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </button>

          <Link
            href="/"
            className="flex items-center gap-2 transition-opacity hover:opacity-80"
          >
            <Image
              src="/image.png"
              alt="Repo Manager"
              width={24}
              height={24}
              className="rounded-sm sm:h-[22px] sm:w-[22px]"
            />
            <span className="hidden text-xs font-semibold tracking-tight sm:inline">
              Repo Manager
            </span>
          </Link>

          <span className="hidden text-border lg:inline">/</span>
          <span className="hidden max-w-[140px] truncate font-mono text-xs text-muted-foreground lg:inline">
            {userName}
          </span>
        </div>

        {/* Integrated search bar — larger h-9 on mobile, compact h-8 on desktop */}
        <div className="relative min-w-0 flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground sm:left-2.5 sm:h-3.5 sm:w-3.5" />
          <input
            ref={searchInputRef}
            value={filters.search}
            onChange={(e) => filters.setSearch(e.target.value)}
            placeholder="Search repos..."
            aria-label="Search repositories"
            className="flex h-9 w-full items-center rounded-md border border-hairline bg-canvas pl-9 pr-9 font-mono text-[13px] leading-none text-foreground placeholder:text-muted-foreground/70 outline-none transition-[border-color,box-shadow] focus:border-accent-op/60 focus:ring-2 focus:ring-accent-op/20 sm:h-8 sm:pl-8 sm:text-xs"
          />
          {filters.search ? (
            <button
              type="button"
              onClick={() => filters.setSearch("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-sm text-muted-foreground hover:bg-muted hover:text-foreground sm:h-5 sm:w-5"
            >
              <X className="h-3.5 w-3.5 sm:h-3 sm:w-3" />
            </button>
          ) : (
            <span className="kbd pointer-events-none absolute right-2 top-1/2 hidden -translate-y-1/2 sm:inline-flex">
              /
            </span>
          )}
        </div>

        {/* Right workbench controls — hidden on small devices (moved into sidebar drawer) */}
        <div className="hidden shrink-0 items-center gap-1.5 md:flex">
          <select
            value={filters.sortBy}
            onChange={(e) => filters.setSortBy(e.target.value as RepoSort)}
            aria-label="Sort repositories"
            className="hidden h-8 rounded-md border border-hairline bg-canvas px-2.5 font-mono text-[11px] leading-none text-muted-foreground outline-none transition-[border-color,box-shadow] focus:border-accent-op/60 focus:ring-2 focus:ring-accent-op/20 lg:block"
          >
            <option value="pushed">pushed</option>
            <option value="size">size</option>
            <option value="stars">stars</option>
            <option value="created">created</option>
            <option value="name">name</option>
          </select>

          <Button
            variant="ghost"
            size="icon-sm"
            onClick={handleExport}
            aria-label="Export JSON"
            title="Export JSON backup"
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
          >
            <Download className="h-3.5 w-3.5" />
          </Button>

          <Button
            variant="ghost"
            size="icon-sm"
            disabled={mutations.refreshing}
            onClick={() => void mutations.refreshRepos()}
            aria-label="Refresh repositories"
            title="Refresh from GitHub"
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 ${mutations.refreshing ? "animate-spin" : ""}`}
            />
          </Button>

          <ModeToggle />

          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => void handleSignOut()}
            aria-label="Sign out"
            title="Sign out"
            className="h-8 w-8 text-muted-foreground hover:text-danger-op"
          >
            <LogOut className="h-3.5 w-3.5" />
          </Button>
        </div>
      </header>

      {/* Telemetry Ribbon */}
      <TelemetryRibbon
        repos={repos}
        shownCount={filters.filteredRepos.length}
        rateLimit={rateLimit}
      />

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            aria-hidden="true"
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px]"
          />
          <div className="relative z-10 flex h-full shadow-2xl">
            <FacetSidebar
              preset={filters.preset}
              language={filters.language}
              sortBy={filters.sortBy}
              presetCounts={filters.presetCounts}
              languageFacets={filters.languageFacets}
              totalRepos={repos.length}
              refreshing={mutations.refreshing}
              onSelectPreset={filters.setPreset}
              onSelectLanguage={filters.setLanguage}
              onChangeSort={filters.setSortBy}
              onRefresh={() => void mutations.refreshRepos()}
              onExport={handleExport}
              onSignOut={() => void handleSignOut()}
              onCloseMobile={() => setMobileFiltersOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Main Workbench Grid: Facet Rail + Virtualized Table + Right Inspector */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {sidebarOpen && (
          <FacetSidebar
            preset={filters.preset}
            language={filters.language}
            presetCounts={filters.presetCounts}
            languageFacets={filters.languageFacets}
            totalRepos={repos.length}
            onSelectPreset={filters.setPreset}
            onSelectLanguage={filters.setLanguage}
            className="hidden md:flex"
          />
        )}

        <main className="flex min-h-0 min-w-0 flex-1 flex-col bg-canvas">
          <RepoTable
            repos={filters.filteredRepos}
            selectedSet={selection.selectedSet}
            activeIndex={selection.activeIndex}
            pendingSet={mutations.pendingSet}
            allFilteredSelected={selection.allFilteredSelected}
            onToggleAll={selection.toggleAllFiltered}
            onToggleSelect={selection.toggleOne}
            onInspect={(repo, idx) => {
              selection.setActiveIndex(idx);
              setInspectedRepoName((prev) =>
                prev === repo.full_name ? null : repo.full_name
              );
            }}
            onResetFilters={filters.resetFilters}
          />
        </main>

        <RepoInspector
          repo={inspectedRepo}
          pending={
            inspectedRepo
              ? mutations.pendingSet.has(inspectedRepo.full_name)
              : false
          }
          onClose={() => setInspectedRepoName(null)}
          onToggleVisibility={(repo) =>
            void mutations.setVisibility([repo.full_name], !repo.private)
          }
          onToggleArchive={(repo) =>
            void mutations.setArchived([repo.full_name], !repo.archived)
          }
          onRequestDelete={(repo) => openDeleteDialog([repo.full_name])}
        />
      </div>

      {/* Floating Bottom Command Dock */}
      <FloatingActionDock
        count={selection.selectedCount}
        disabled={mutations.deleting}
        onMakePublic={() =>
          void mutations.setVisibility(selection.selectedList, false)
        }
        onMakePrivate={() =>
          void mutations.setVisibility(selection.selectedList, true)
        }
        onArchive={() => {
          const allArchived = selection.selectedList.every(
            (name) => repos.find((r) => r.full_name === name)?.archived
          );
          void mutations.setArchived(selection.selectedList, !allArchived);
        }}
        onDelete={() => openDeleteDialog(selection.selectedList)}
        onClear={selection.clearSelection}
      />

      {/* Staging Plan Deletion Dialog */}
      <BulkDeleteDialog
        open={deleteOpen}
        repos={deleteRepoObjects}
        deleting={mutations.deleting}
        onOpenChange={setDeleteOpen}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
