"use client";

import { useCallback, useRef, useState } from "react";
import type { GitHubRepo } from "@/types/github";

export function useRepoSelection(filteredRepos: GitHubRepo[]) {
  const [selectedSet, setSelectedSet] = useState<Set<string>>(() => new Set());
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const lastClickedIndexRef = useRef<number | null>(null);

  const toggleOne = useCallback(
    (fullName: string, index: number, shiftKey: boolean) => {
      setSelectedSet((prev) => {
        const next = new Set(prev);
        if (
          shiftKey &&
          lastClickedIndexRef.current !== null &&
          lastClickedIndexRef.current !== index
        ) {
          const start = Math.min(lastClickedIndexRef.current, index);
          const end = Math.max(lastClickedIndexRef.current, index);
          const shouldSelect = !prev.has(fullName);
          for (let i = start; i <= end; i += 1) {
            const target = filteredRepos[i];
            if (!target) continue;
            if (shouldSelect) next.add(target.full_name);
            else next.delete(target.full_name);
          }
        } else {
          if (next.has(fullName)) next.delete(fullName);
          else next.add(fullName);
        }
        return next;
      });
      lastClickedIndexRef.current = index;
      setActiveIndex(index);
    },
    [filteredRepos]
  );

  const toggleAllFiltered = useCallback(() => {
    setSelectedSet((prev) => {
      const allSelected =
        filteredRepos.length > 0 &&
        filteredRepos.every((r) => prev.has(r.full_name));
      const next = new Set(prev);
      if (allSelected) {
        for (const repo of filteredRepos) next.delete(repo.full_name);
      } else {
        for (const repo of filteredRepos) next.add(repo.full_name);
      }
      return next;
    });
  }, [filteredRepos]);

  const clearSelection = useCallback(() => {
    setSelectedSet(new Set());
    lastClickedIndexRef.current = null;
  }, []);

  const removeFromSelection = useCallback((names: string[]) => {
    setSelectedSet((prev) => {
      const next = new Set(prev);
      for (const n of names) next.delete(n);
      return next;
    });
  }, []);

  const allFilteredSelected =
    filteredRepos.length > 0 &&
    filteredRepos.every((r) => selectedSet.has(r.full_name));

  return {
    selectedSet,
    selectedList: Array.from(selectedSet),
    selectedCount: selectedSet.size,
    activeIndex,
    setActiveIndex,
    allFilteredSelected,
    toggleOne,
    toggleAllFiltered,
    clearSelection,
    removeFromSelection,
  };
}
