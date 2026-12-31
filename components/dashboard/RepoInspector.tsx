"use client";

import {
  Archive,
  AlertCircle,
  ExternalLink,
  GitBranch,
  GitFork,
  Globe,
  HardDrive,
  Lock,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  formatBytesFromKb,
  formatRelativeAge,
  getLanguageColor,
  splitRepoFullName,
} from "@/lib/language-colors";
import type { GitHubRepo } from "@/types/github";

interface RepoInspectorProps {
  repo: GitHubRepo | null;
  pending: boolean;
  onClose: () => void;
  onToggleVisibility: (repo: GitHubRepo) => void;
  onToggleArchive: (repo: GitHubRepo) => void;
  onRequestDelete: (repo: GitHubRepo) => void;
}

export function RepoInspector({
  repo,
  pending,
  onClose,
  onToggleVisibility,
  onToggleArchive,
  onRequestDelete,
}: RepoInspectorProps) {
  if (!repo) return null;

  const { owner, name } = splitRepoFullName(repo.full_name);

  return (
    <aside className="workbench-scroll fixed inset-y-0 right-0 z-40 flex w-full max-w-sm flex-col border-l border-hairline bg-surface shadow-2xl lg:static lg:z-auto lg:w-80 lg:shrink-0 lg:shadow-none">
      {/* Header */}
      <div className="pattern-dots flex h-12 shrink-0 items-center justify-between border-b border-hairline bg-canvas/70 px-4">
        <div className="min-w-0">
          <p className="truncate font-mono text-xs">
            <span className="text-muted-foreground/70">{owner}/</span>
            <span className="font-semibold text-foreground">{name}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inspector"
          className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 space-y-6 overflow-y-auto p-4 text-xs">
        <div>
          <p className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Description
          </p>
          <p className="leading-relaxed text-foreground/90">
            {repo.description || "No description provided."}
          </p>
        </div>

        {/* Metrics grid */}
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-hairline bg-canvas p-2.5">
            <p className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <Star className="h-3 w-3" /> Stars
            </p>
            <p className="mt-1 font-mono text-sm font-semibold tabular-nums">
              {repo.stargazers_count.toLocaleString()}
            </p>
          </div>
          <div className="rounded-lg border border-hairline bg-canvas p-2.5">
            <p className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <GitFork className="h-3 w-3" /> Forks
            </p>
            <p className="mt-1 font-mono text-sm font-semibold tabular-nums">
              {repo.forks_count.toLocaleString()}
            </p>
          </div>
          <div className="rounded-lg border border-hairline bg-canvas p-2.5">
            <p className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <HardDrive className="h-3 w-3" /> Size
            </p>
            <p className="mt-1 font-mono text-sm font-semibold tabular-nums">
              {formatBytesFromKb(repo.size)}
            </p>
          </div>
          <div className="rounded-lg border border-hairline bg-canvas p-2.5">
            <p className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <AlertCircle className="h-3 w-3" /> Issues
            </p>
            <p className="mt-1 font-mono text-sm font-semibold tabular-nums">
              {repo.open_issues_count}
            </p>
          </div>
        </div>

        {/* Metadata rows */}
        <div className="divide-y divide-hairline rounded-lg border border-hairline bg-canvas">
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-muted-foreground">Language</span>
            <span className="flex items-center gap-1.5 font-medium">
              {repo.language ? (
                <>
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: getLanguageColor(repo.language) }}
                  />
                  {repo.language}
                </>
              ) : (
                "—"
              )}
            </span>
          </div>
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-muted-foreground">Branch</span>
            <span className="flex items-center gap-1 font-mono">
              <GitBranch className="h-3 w-3 text-muted-foreground" />
              {repo.default_branch ?? "main"}
            </span>
          </div>
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-muted-foreground">Last push</span>
            <span className="font-mono tabular-nums">
              {formatRelativeAge(repo.pushed_at ?? repo.updated_at)}
            </span>
          </div>
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-muted-foreground">Created</span>
            <span className="font-mono tabular-nums">
              {new Date(repo.created_at).toLocaleDateString()}
            </span>
          </div>
          <div className="flex items-center justify-between px-3 py-2">
            <span className="text-muted-foreground">Admin access</span>
            <span
              className={`font-mono ${
                repo.permissions?.admin ? "text-accent-op" : "text-warn-op"
              }`}
            >
              {repo.permissions?.admin ? "yes" : "limited"}
            </span>
          </div>
        </div>

        {/* Quick actions */}
        <div className="space-y-2">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Quick Actions
          </p>
          <Button
            variant="outline"
            size="sm"
            disabled={pending}
            onClick={() => onToggleVisibility(repo)}
            className="w-full justify-between"
          >
            <span className="flex items-center gap-2">
              {repo.private ? (
                <Globe className="h-3.5 w-3.5 text-accent-op" />
              ) : (
                <Lock className="h-3.5 w-3.5" />
              )}
              {repo.private ? "Make Public" : "Make Private"}
            </span>
            <span className="kbd">{repo.private ? "U" : "P"}</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            disabled={pending}
            onClick={() => onToggleArchive(repo)}
            className="w-full justify-between"
          >
            <span className="flex items-center gap-2">
              <Archive className="h-3.5 w-3.5 text-warn-op" />
              {repo.archived ? "Unarchive repository" : "Archive repository"}
            </span>
            <span className="kbd">A</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            asChild
            className="w-full justify-between"
          >
            <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
              <span className="flex items-center gap-2">
                <ExternalLink className="h-3.5 w-3.5" />
                Open on GitHub
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">
                ↗
              </span>
            </a>
          </Button>
        </div>

        {/* Scoped Danger Zone */}
        <div className="pattern-hatch rounded-lg border border-danger-op/30 bg-danger-op/[0.06] p-3">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-danger-op">
            Danger Zone
          </p>
          <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
            Opens the staging dialog to confirm permanent deletion.
          </p>
          <Button
            variant="destructive"
            size="sm"
            disabled={pending}
            onClick={() => onRequestDelete(repo)}
            className="mt-3 w-full gap-1.5"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Stage for deletion
          </Button>
        </div>
      </div>
    </aside>
  );
}
