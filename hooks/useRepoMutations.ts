"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "next-toast";
import type {
  GitHubArchiveResponse,
  GitHubDeleteResponse,
  GitHubRepo,
  GitHubVisibilityResponse,
} from "@/types/github";

interface UseRepoMutationsOptions {
  repos: GitHubRepo[];
  setRepos: React.Dispatch<React.SetStateAction<GitHubRepo[]>>;
  removeFromSelection: (names: string[]) => void;
  onRateLimit?: (rl: {
    remaining: number;
    limit: number;
    resetAt: string | null;
  }) => void;
}

export function useRepoMutations({
  repos,
  setRepos,
  removeFromSelection,
  onRateLimit,
}: UseRepoMutationsOptions) {
  const [pendingSet, setPendingSet] = useState<Set<string>>(() => new Set());
  const [refreshing, setRefreshing] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  const markPending = (names: string[], add: boolean) => {
    setPendingSet((prev) => {
      const next = new Set(prev);
      for (const n of names) {
        if (add) next.add(n);
        else next.delete(n);
      }
      return next;
    });
  };

  const refreshRepos = useCallback(async () => {
    setRefreshing(true);
    const id = toast.loading("Syncing repositories...");
    try {
      const res = await fetch("/api/github/repos", { cache: "no-store" });
      if (res.status === 401) {
        toast.update(id, {
          type: "error",
          message: "Session expired",
          description: "Please sign in again.",
          dismissible: true,
          duration: 4000,
        });
        router.push("/");
        return;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as {
        repos: GitHubRepo[];
        rateLimit?: {
          remaining: number;
          limit: number;
          resetAt: string | null;
        } | null;
      };
      setRepos(data.repos);
      if (data.rateLimit) onRateLimit?.(data.rateLimit);
      toast.update(id, {
        type: "success",
        message: "Synced with GitHub",
        description: `${data.repos.length} repositories loaded.`,
        dismissible: true,
        duration: 2400,
      });
    } catch {
      toast.update(id, {
        type: "error",
        message: "Sync failed",
        description: "Check your connection and try again.",
        dismissible: true,
        duration: 4000,
      });
    } finally {
      setRefreshing(false);
    }
  }, [router, setRepos]);

  const setVisibility = useCallback(
    async (targets: string[], isPrivate: boolean) => {
      if (targets.length === 0) return;

      const snapshot = new Map<string, boolean>();
      for (const repo of repos) {
        if (targets.includes(repo.full_name)) {
          snapshot.set(repo.full_name, repo.private);
        }
      }

      // Optimistic update
      const targetSet = new Set(targets);
      setRepos((prev) =>
        prev.map((r) =>
          targetSet.has(r.full_name) ? { ...r, private: isPrivate } : r
        )
      );
      markPending(targets, true);

      try {
        const res = await fetch("/api/github/visibility", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ repos: targets, private: isPrivate }),
        });

        if (res.status === 401) {
          setRepos((prev) =>
            prev.map((r) =>
              snapshot.has(r.full_name)
                ? { ...r, private: snapshot.get(r.full_name) ?? r.private }
                : r
            )
          );
          toast.error("Session expired", { description: "Please sign in again." });
          router.push("/");
          return;
        }

        if (!res.ok) {
          throw new Error("Request failed");
        }

        const data = (await res.json()) as GitHubVisibilityResponse & {
          rateLimit?: {
            remaining: number;
            limit: number;
            resetAt: string | null;
          } | null;
        };
        if (data.rateLimit) onRateLimit?.(data.rateLimit);
        const failed = data.results.filter(
          (r) => !(r.status >= 200 && r.status < 300)
        );
        const failedNames = new Set(failed.map((f) => f.repo));

        if (failedNames.size > 0) {
          // Roll back only failed items
          setRepos((prev) =>
            prev.map((r) =>
              failedNames.has(r.full_name)
                ? { ...r, private: snapshot.get(r.full_name) ?? r.private }
                : r
            )
          );
        }

        const okCount = data.results.length - failed.length;
        const label = isPrivate ? "Private" : "Public";
        if (failed.length === 0) {
          const changed = targets.filter((t) => snapshot.get(t) !== isPrivate);
          toast.success(`Marked ${okCount} as ${label}`, {
            description: targets.length === 1 ? targets[0] : undefined,
            duration: 4500,
            action:
              changed.length > 0
                ? {
                    label: "Undo",
                    onClick: () => {
                      void setVisibility(changed, !isPrivate);
                    },
                  }
                : undefined,
          });
        } else {
          toast.warning(`${okCount} updated, ${failed.length} failed`, {
            description: failed.map((f) => `${f.repo} (${f.status})`).join(", "),
            duration: 5000,
          });
        }
      } catch {
        // Full rollback
        setRepos((prev) =>
          prev.map((r) =>
            snapshot.has(r.full_name)
              ? { ...r, private: snapshot.get(r.full_name) ?? r.private }
              : r
          )
        );
        toast.error("Visibility update failed", {
          description: "Changes were rolled back.",
        });
      } finally {
        markPending(targets, false);
      }
    },
    [repos, router, setRepos]
  );

  const setArchived = useCallback(
    async (targets: string[], archived: boolean) => {
      if (targets.length === 0) return;

      const snapshot = new Map<string, boolean>();
      for (const repo of repos) {
        if (targets.includes(repo.full_name)) {
          snapshot.set(repo.full_name, repo.archived);
        }
      }

      const targetSet = new Set(targets);
      setRepos((prev) =>
        prev.map((r) =>
          targetSet.has(r.full_name) ? { ...r, archived } : r
        )
      );
      markPending(targets, true);

      try {
        const res = await fetch("/api/github/archive", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ repos: targets, archived }),
        });

        if (res.status === 401) {
          setRepos((prev) =>
            prev.map((r) =>
              snapshot.has(r.full_name)
                ? { ...r, archived: snapshot.get(r.full_name) ?? r.archived }
                : r
            )
          );
          toast.error("Session expired");
          router.push("/");
          return;
        }

        if (!res.ok) throw new Error("Request failed");

        const data = (await res.json()) as GitHubArchiveResponse & {
          rateLimit?: {
            remaining: number;
            limit: number;
            resetAt: string | null;
          } | null;
        };
        if (data.rateLimit) onRateLimit?.(data.rateLimit);
        const failed = data.results.filter(
          (r) => !(r.status >= 200 && r.status < 300)
        );
        const failedNames = new Set(failed.map((f) => f.repo));

        if (failedNames.size > 0) {
          setRepos((prev) =>
            prev.map((r) =>
              failedNames.has(r.full_name)
                ? { ...r, archived: snapshot.get(r.full_name) ?? r.archived }
                : r
            )
          );
        }

        const okCount = data.results.length - failed.length;
        const verb = archived ? "Archived" : "Unarchived";
        if (failed.length === 0) {
          const changed = targets.filter((t) => snapshot.get(t) !== archived);
          toast.success(`${verb} ${okCount} ${okCount === 1 ? "repo" : "repos"}`, {
            description: targets.length === 1 ? targets[0] : undefined,
            duration: 4500,
            action:
              changed.length > 0
                ? {
                    label: "Undo",
                    onClick: () => {
                      void setArchived(changed, !archived);
                    },
                  }
                : undefined,
          });
        } else {
          toast.warning(`${okCount} updated, ${failed.length} failed`, {
            description: failed.map((f) => `${f.repo} (${f.status})`).join(", "),
            duration: 5000,
          });
        }
      } catch {
        setRepos((prev) =>
          prev.map((r) =>
            snapshot.has(r.full_name)
              ? { ...r, archived: snapshot.get(r.full_name) ?? r.archived }
              : r
          )
        );
        toast.error("Archive update failed", {
          description: "Changes were rolled back.",
        });
      } finally {
        markPending(targets, false);
      }
    },
    [repos, router, setRepos]
  );

  const deleteRepos = useCallback(
    async (targets: string[]): Promise<boolean> => {
      if (targets.length === 0) return false;
      setDeleting(true);
      const id = toast.loading(
        `Deleting ${targets.length} ${targets.length === 1 ? "repository" : "repositories"}...`
      );
      try {
        const res = await fetch("/api/github/delete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ repos: targets }),
        });

        if (res.status === 401) {
          toast.update(id, {
            type: "error",
            message: "Session expired",
            dismissible: true,
            duration: 4000,
          });
          router.push("/");
          return false;
        }

        if (!res.ok) throw new Error("Delete failed");

        const data = (await res.json()) as GitHubDeleteResponse & {
          rateLimit?: {
            remaining: number;
            limit: number;
            resetAt: string | null;
          } | null;
        };
        if (data.rateLimit) onRateLimit?.(data.rateLimit);
        const ok = data.results
          .filter((r) => (r.status >= 200 && r.status < 300) || r.status === 404)
          .map((r) => r.repo);
        const failed = data.results.filter(
          (r) => !(r.status >= 200 && r.status < 300) && r.status !== 404
        );

        if (ok.length > 0) {
          const okSet = new Set(ok);
          setRepos((prev) => prev.filter((r) => !okSet.has(r.full_name)));
          removeFromSelection(ok);
        }

        if (failed.length === 0) {
          toast.update(id, {
            type: "success",
            message: `Deleted ${ok.length} ${ok.length === 1 ? "repository" : "repositories"}`,
            dismissible: true,
            duration: 3500,
          });
          return true;
        }

        toast.update(id, {
          type: ok.length > 0 ? "warning" : "error",
          message: `${ok.length} deleted, ${failed.length} failed`,
          description: failed.map((f) => `${f.repo} (${f.status})`).join(", "),
          dismissible: true,
          duration: 5500,
        });
        return ok.length > 0;
      } catch {
        toast.update(id, {
          type: "error",
          message: "Deletion failed",
          description: "Network error while contacting server.",
          dismissible: true,
          duration: 4500,
        });
        return false;
      } finally {
        setDeleting(false);
      }
    },
    [removeFromSelection, router, setRepos]
  );

  return {
    pendingSet,
    refreshing,
    deleting,
    refreshRepos,
    setVisibility,
    setArchived,
    deleteRepos,
  };
}
