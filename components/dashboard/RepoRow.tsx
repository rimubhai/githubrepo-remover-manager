"use client";

import React from "react";
import { Archive, Check, GitFork, Globe, Lock } from "lucide-react";
import {
  formatBytesFromKb,
  formatRelativeAge,
  getAgeInDays,
  getLanguageColor,
  splitRepoFullName,
  STALE_DAYS_THRESHOLD,
} from "@/lib/language-colors";
import type { GitHubRepo } from "@/types/github";

interface RepoRowProps {
  repo: GitHubRepo;
  index: number;
  selected: boolean;
  active: boolean;
  pending: boolean;
  maxSizeKb: number;
  onToggleSelect: (fullName: string, index: number, shiftKey: boolean) => void;
  onInspect: (repo: GitHubRepo, index: number) => void;
  style?: React.CSSProperties;
}

export const RepoRow = React.memo(function RepoRow({
  repo,
  index,
  selected,
  active,
  pending,
  maxSizeKb,
  onToggleSelect,
  onInspect,
  style,
}: RepoRowProps) {
  const { owner, name } = splitRepoFullName(repo.full_name);
  const pushedRef = repo.pushed_at ?? repo.updated_at;
  const ageDays = getAgeInDays(pushedRef);
  const isStale = !repo.archived && ageDays >= STALE_DAYS_THRESHOLD;
  const sizePct = maxSizeKb > 0 ? Math.min(100, (repo.size / maxSizeKb) * 100) : 0;

  return (
    <div
      style={style}
      role="row"
      aria-selected={selected}
      onClick={() => onInspect(repo, index)}
      className={`group flex min-h-[72px] cursor-pointer items-center gap-3.5 border-b border-hairline px-4 py-3 text-sm transition-colors duration-100 select-none md:h-11 md:min-h-0 md:gap-3 md:py-0 md:text-xs ${
        selected
          ? "bg-accent-op/[0.08]"
          : active
            ? "bg-accent/70"
            : "hover:bg-accent/40"
      } ${active ? "ring-1 ring-inset ring-accent-op/40" : ""}`}
    >
      {/* Checkbox cell — larger tap target on mobile */}
      <button
        type="button"
        aria-label={`Select ${repo.full_name}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleSelect(repo.full_name, index, e.shiftKey);
        }}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md hover:bg-muted md:h-6 md:w-6 md:rounded-sm"
      >
        <span
          className={`flex h-5 w-5 items-center justify-center rounded-[5px] border transition-colors md:h-4 md:w-4 md:rounded-[4px] ${
            selected
              ? "border-accent-op bg-accent-op text-canvas"
              : "border-input bg-canvas group-hover:border-muted-foreground/60"
          }`}
        >
          {selected && <Check className="h-3.5 w-3.5 stroke-[2.75] md:h-3 md:w-3" />}
        </span>
      </button>

      {/* Mobile two-line layout (< md) */}
      <div className="flex min-w-0 flex-1 flex-col gap-1.5 md:hidden">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-mono text-[14px] leading-snug">
            <span className="text-muted-foreground/65">{owner}/</span>
            <span className="font-semibold text-foreground">{name}</span>
          </span>
          <span
            className={`shrink-0 font-mono text-xs tabular-nums ${
              isStale
                ? "text-warn-op"
                : ageDays <= 30
                  ? "text-foreground"
                  : "text-muted-foreground"
            }`}
          >
            {formatRelativeAge(pushedRef)}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
          <span
            className={`inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-mono text-[11px] font-medium ${
              pending ? "animate-pulse opacity-60" : ""
            } ${
              repo.private
                ? "bg-muted text-muted-foreground"
                : "bg-accent-op/12 text-accent-op"
            }`}
          >
            {repo.private ? (
              <Lock className="h-3 w-3" />
            ) : (
              <Globe className="h-3 w-3" />
            )}
            {repo.private ? "Private" : "Public"}
          </span>

          {repo.language && (
            <span className="inline-flex items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: getLanguageColor(repo.language) }}
              />
              <span>{repo.language}</span>
            </span>
          )}

          <span className="font-mono tabular-nums">
            {formatBytesFromKb(repo.size)}
          </span>

          {repo.stargazers_count > 0 && (
            <span className="font-mono tabular-nums">
              {repo.stargazers_count} ★
            </span>
          )}

          {repo.fork && (
            <span className="inline-flex items-center gap-1 text-[11px]">
              <GitFork className="h-3 w-3" />
              Fork
            </span>
          )}

          {repo.archived && (
            <span className="inline-flex items-center gap-1 text-[11px] text-warn-op">
              <Archive className="h-3 w-3" />
              Archived
            </span>
          )}
        </div>
      </div>

      {/* Desktop single-line workbench columns (md+) */}
      <div className="hidden min-w-0 flex-1 items-center gap-2 md:flex">
        <span className="truncate font-mono text-[12.5px]">
          <span className="text-muted-foreground/60">{owner}/</span>
          <span className="font-medium text-foreground">{name}</span>
        </span>
        {repo.fork && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded border border-hairline bg-muted/60 px-1.5 py-0.5 text-[10px] text-muted-foreground">
            <GitFork className="h-2.5 w-2.5" />
            fork
          </span>
        )}
        {repo.archived && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded border border-warn-op/30 bg-warn-op/10 px-1.5 py-0.5 text-[10px] text-warn-op">
            <Archive className="h-2.5 w-2.5" />
            archived
          </span>
        )}
      </div>

      <div className="hidden w-20 shrink-0 items-center md:flex">
        <span
          className={`inline-flex items-center gap-1 rounded-sm px-1.5 py-0.5 font-mono text-[10px] transition-opacity ${
            pending ? "animate-pulse opacity-60" : ""
          } ${
            repo.private
              ? "bg-muted text-muted-foreground"
              : "bg-accent-op/12 text-accent-op"
          }`}
        >
          {repo.private ? (
            <Lock className="h-2.5 w-2.5" />
          ) : (
            <Globe className="h-2.5 w-2.5" />
          )}
          {repo.private ? "priv" : "pub"}
        </span>
      </div>

      <div className="hidden w-28 shrink-0 items-center gap-1.5 truncate text-muted-foreground lg:flex">
        {repo.language ? (
          <>
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: getLanguageColor(repo.language) }}
            />
            <span className="truncate">{repo.language}</span>
          </>
        ) : (
          <span className="opacity-40">—</span>
        )}
      </div>

      <div className="hidden w-14 shrink-0 text-right font-mono tabular-nums text-muted-foreground xl:block">
        {repo.stargazers_count > 0 ? `${repo.stargazers_count} ★` : "—"}
      </div>

      <div className="hidden w-28 shrink-0 items-center justify-end gap-2 md:flex">
        <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
          {formatBytesFromKb(repo.size)}
        </span>
        <span className="h-1 w-10 overflow-hidden rounded-full bg-muted">
          <span
            className={`block h-full rounded-full ${
              sizePct > 50 ? "bg-warn-op" : "bg-muted-foreground/50"
            }`}
            style={{ width: `${Math.max(4, sizePct)}%` }}
          />
        </span>
      </div>

      <div
        className={`hidden w-16 shrink-0 text-right font-mono text-[11px] tabular-nums md:block ${
          isStale
            ? "text-warn-op"
            : ageDays <= 30
              ? "text-foreground"
              : "text-muted-foreground"
        }`}
      >
        {formatRelativeAge(pushedRef)}
      </div>
    </div>
  );
});
