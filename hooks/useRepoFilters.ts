"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  getAgeInDays,
  HEAVY_KB_THRESHOLD,
  STALE_DAYS_THRESHOLD,
} from "@/lib/language-colors";
import type { GitHubRepo } from "@/types/github";

export type RepoPreset =
  | "all"
  | "stale"
  | "zero-star-forks"
  | "heavy"
  | "empty"
  | "portfolio-gaps"
  | "read-only"
  | "archived"
  | "public"
  | "private";

export type RepoSort = "pushed" | "stars" | "size" | "name" | "created";

const VALID_PRESETS = new Set<RepoPreset>([
  "all",
  "stale",
  "zero-star-forks",
  "heavy",
  "empty",
  "portfolio-gaps",
  "read-only",
  "archived",
  "public",
  "private",
]);

const VALID_SORTS = new Set<RepoSort>([
  "pushed",
  "stars",
  "size",
  "name",
  "created",
]);

export function useRepoFilters(repos: GitHubRepo[]) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const rawPreset = searchParams.get("preset") as RepoPreset | null;
  const preset: RepoPreset =
    rawPreset && VALID_PRESETS.has(rawPreset) ? rawPreset : "all";

  const rawSort = searchParams.get("sort") as RepoSort | null;
  const sortBy: RepoSort =
    rawSort && VALID_SORTS.has(rawSort) ? rawSort : "pushed";

  const search = searchParams.get("q") ?? "";
  const language = searchParams.get("lang") ?? "all";

  const updateParams = useCallback(
    (patch: Record<string, string | null>) => {
      const next = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(patch)) {
        if (!value || value === "all" || (key === "sort" && value === "pushed")) {
          next.delete(key);
        } else {
          next.set(key, value);
        }
      }
      const query = next.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    },
    [pathname, router, searchParams]
  );

  const setPreset = useCallback(
    (value: RepoPreset) => updateParams({ preset: value }),
    [updateParams]
  );

  const setSortBy = useCallback(
    (value: RepoSort) => updateParams({ sort: value }),
    [updateParams]
  );

  const setSearch = useCallback(
    (value: string) => updateParams({ q: value || null }),
    [updateParams]
  );

  const setLanguage = useCallback(
    (value: string) => updateParams({ lang: value }),
    [updateParams]
  );

  const resetFilters = useCallback(() => {
    router.replace(pathname, { scroll: false });
  }, [pathname, router]);

  const presetCounts = useMemo(() => {
    let stale = 0;
    let zeroStarForks = 0;
    let heavy = 0;
    let empty = 0;
    let portfolioGaps = 0;
    let readOnly = 0;
    let archived = 0;
    let publicCount = 0;
    let privateCount = 0;

    for (const repo of repos) {
      const pushedRef = repo.pushed_at ?? repo.updated_at;
      if (!repo.archived && getAgeInDays(pushedRef) >= STALE_DAYS_THRESHOLD) {
        stale += 1;
      }
      if (repo.fork && repo.stargazers_count === 0) zeroStarForks += 1;
      if (repo.size >= HEAVY_KB_THRESHOLD) heavy += 1;
      if (repo.size === 0) empty += 1;
      if (!repo.private && !repo.fork && !repo.archived && !repo.description) {
        portfolioGaps += 1;
      }
      if (repo.permissions?.admin === false) readOnly += 1;
      if (repo.archived) archived += 1;
      if (repo.private) privateCount += 1;
      else publicCount += 1;
    }

    return {
      all: repos.length,
      stale,
      "zero-star-forks": zeroStarForks,
      heavy,
      empty,
      "portfolio-gaps": portfolioGaps,
      "read-only": readOnly,
      archived,
      public: publicCount,
      private: privateCount,
    };
  }, [repos]);

  const languageFacets = useMemo(() => {
    const counts = new Map<string, number>();
    for (const repo of repos) {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12);
  }, [repos]);

  const filteredRepos = useMemo(() => {
    const q = search.trim().toLowerCase();

    const list = repos.filter((repo) => {
      const pushedRef = repo.pushed_at ?? repo.updated_at;
      if (
        preset === "stale" &&
        (repo.archived || getAgeInDays(pushedRef) < STALE_DAYS_THRESHOLD)
      ) {
        return false;
      }
      if (
        preset === "zero-star-forks" &&
        (!repo.fork || repo.stargazers_count > 0)
      ) {
        return false;
      }
      if (preset === "heavy" && repo.size < HEAVY_KB_THRESHOLD) return false;
      if (preset === "empty" && repo.size !== 0) return false;
      if (
        preset === "portfolio-gaps" &&
        (repo.private || repo.fork || repo.archived || Boolean(repo.description))
      ) {
        return false;
      }
      if (preset === "read-only" && repo.permissions?.admin !== false) {
        return false;
      }
      if (preset === "archived" && !repo.archived) return false;
      if (preset === "public" && repo.private) return false;
      if (preset === "private" && !repo.private) return false;

      if (language !== "all" && repo.language !== language) return false;

      if (!q) return true;
      return (
        repo.full_name.toLowerCase().includes(q) ||
        (repo.description?.toLowerCase().includes(q) ?? false) ||
        (repo.language?.toLowerCase().includes(q) ?? false)
      );
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case "stars":
          return b.stargazers_count - a.stargazers_count;
        case "size":
          return b.size - a.size;
        case "name":
          return a.full_name.localeCompare(b.full_name);
        case "created":
          return (
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
        case "pushed":
        default: {
          const aTime = new Date(a.pushed_at ?? a.updated_at).getTime();
          const bTime = new Date(b.pushed_at ?? b.updated_at).getTime();
          return bTime - aTime;
        }
      }
    });
  }, [repos, preset, language, search, sortBy]);

  return {
    preset,
    sortBy,
    search,
    language,
    presetCounts,
    languageFacets,
    filteredRepos,
    setPreset,
    setSortBy,
    setSearch,
    setLanguage,
    resetFilters,
  };
}
