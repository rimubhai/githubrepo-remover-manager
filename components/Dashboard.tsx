"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import {
  Github,
  Trash2,
  CheckCircle,
  Loader2,
  Star,
  GitBranch,
  Eye,
  AlertCircle,
  Calendar,
  Code,
  HardDrive,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import type { GitHubRepo } from "@/types/github";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [selectedRepos, setSelectedRepos] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const router = useRouter();

  const accessToken = session?.accessToken;
  const login = session?.user?.login;

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
  }, [status, router]);

  const fetchRepos = useCallback(async (): Promise<GitHubRepo[]> => {
    if (!accessToken) return [];

    setLoading(true);
    try {
      const res = await fetch(
        "https://api.github.com/user/repos?per_page=100&sort=updated&direction=desc",
        {
          headers: {
            Authorization: `token ${accessToken}`,
            Accept: "application/vnd.github.v3+json",
          },
        }
      );

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }

      const data: unknown = await res.json();
      if (Array.isArray(data)) {
        const typedRepos = data as GitHubRepo[];
        setRepos(typedRepos);
        sessionStorage.setItem("repos_cache", JSON.stringify(typedRepos));
        return typedRepos;
      }

      toast.error("Error parsing repository data.");
      return [];
    } catch (err) {
      console.error("Fetch repos error:", err);
      toast.error("Failed to fetch repositories. Check your connection.");
      return [];
    } finally {
      setLoading(false);
    }
  }, [accessToken]);

  useEffect(() => {
    if (status === "authenticated" && accessToken && login) {
      const cached = sessionStorage.getItem("repos_cache");
      if (cached) {
        try {
          setRepos(JSON.parse(cached) as GitHubRepo[]);
        } catch {
          sessionStorage.removeItem("repos_cache");
        }
      }
      void fetchRepos();
    }
  }, [status, accessToken, login, fetchRepos]);

  const checkPermissions = async (): Promise<boolean> => {
    const firstRepo = repos[0];
    if (!firstRepo || !accessToken) return true;

    try {
      const repoRes = await fetch(
        `https://api.github.com/repos/${firstRepo.full_name}`,
        {
          headers: {
            Authorization: `token ${accessToken}`,
            Accept: "application/vnd.github.v3+json",
          },
        }
      );

      if (repoRes.ok) {
        const repoData = (await repoRes.json()) as GitHubRepo;
        if (!repoData.permissions?.admin) {
          toast.warning(
            "Limited permissions detected. Repository deletion may not work. Please re-authenticate.",
            { duration: 8000 }
          );
          return false;
        }
      }
      return true;
    } catch (error) {
      console.error("Permission check failed:", error);
      return false;
    }
  };

  const toggleSelect = (fullName: string) => {
    setSelectedRepos((prev) =>
      prev.includes(fullName)
        ? prev.filter((item) => item !== fullName)
        : [...prev, fullName]
    );
  };

  const performDelete = async () => {
    if (!accessToken || selectedRepos.length === 0) return;

    setDeleting(true);
    const originalSelected = [...selectedRepos];
    const successfulDeletions: string[] = [];
    const failedDeletions: string[] = [];

    const pendingDeletions = new Set(originalSelected);
    setRepos((prev) =>
      prev.filter((repo) => !pendingDeletions.has(repo.full_name))
    );
    setSelectedRepos([]);

    for (const fullName of originalSelected) {
      try {
        const deleteResponse = await fetch(
          `https://api.github.com/repos/${fullName}`,
          {
            method: "DELETE",
            headers: {
              Authorization: `token ${accessToken}`,
              Accept: "application/vnd.github.v3+json",
              "X-GitHub-Api-Version": "2022-11-28",
            },
          }
        );

        if (deleteResponse.ok || deleteResponse.status === 404) {
          successfulDeletions.push(fullName);
        } else {
          failedDeletions.push(fullName);
          if (deleteResponse.status === 403) {
            toast.error(`Permission denied for ${fullName}`);
          } else {
            toast.error(
              `Failed to delete ${fullName}: ${deleteResponse.status}`
            );
          }
        }
      } catch (error) {
        console.error(`Error deleting ${fullName}:`, error);
        failedDeletions.push(fullName);
        toast.error(`Network error for ${fullName}`);
      }
    }

    setRepos((prev) => {
      const updated = prev.filter(
        (repo) => !successfulDeletions.includes(repo.full_name)
      );
      sessionStorage.setItem("repos_cache", JSON.stringify(updated));
      return updated;
    });

    setDeleting(false);

    setTimeout(() => {
      void fetchRepos().then((freshRepos) => {
        const stillPresent = successfulDeletions.filter((fullName) =>
          freshRepos.some((repo) => repo.full_name === fullName)
        );
        if (stillPresent.length > 0) {
          toast.warning(
            "Some deleted repositories may still appear temporarily due to GitHub caching. They will disappear shortly."
          );
        }
      });
    }, 3000);

    if (successfulDeletions.length > 0) {
      toast.success(
        `Deletion requested for ${successfulDeletions.length} ${
          successfulDeletions.length > 1 ? "repositories" : "repository"
        }`
      );
    }

    if (failedDeletions.length > 0) {
      toast.error(`Failed to delete ${failedDeletions.length} repositories`);
    }
  };

  const handleDelete = async () => {
    if (selectedRepos.length === 0) {
      toast.info("No repositories selected.");
      return;
    }

    const hasPermission = await checkPermissions();
    if (!hasPermission) {
      toast.error(
        "Insufficient permissions. Please re-authenticate and try again."
      );
      return;
    }

    toast.custom(
      (t) => (
        <div className="bg-background border border-border rounded-lg p-4 shadow-lg max-w-md w-full">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Trash2 className="w-5 h-5 text-destructive" />
              <span className="font-semibold">Confirm Deletion</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Are you sure you want to delete{" "}
              <strong>{selectedRepos.length}</strong>{" "}
              {selectedRepos.length > 1 ? "repositories" : "repository"}? This
              action cannot be undone.
            </p>
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => toast.dismiss(t)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => {
                  toast.dismiss(t);
                  void performDelete();
                }}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete
              </Button>
            </div>
          </div>
        </div>
      ),
      { duration: 10000 }
    );
  };

  if (status === "loading") {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin w-6 h-6 mr-2" /> Loading session...
      </div>
    );
  }

  if (status === "unauthenticated") return null;

  return (
    <div className="min-h-screen py-24">
      <div className="p-6 max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Github className="w-6 h-6" /> Welcome {login || "Guest"}
          </h1>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <Button
            variant="destructive"
            onClick={() => void handleDelete()}
            disabled={selectedRepos.length === 0 || deleting || loading}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            {deleting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Deleting...
              </>
            ) : (
              `Delete Selected (${selectedRepos.length})`
            )}
          </Button>
          {selectedRepos.length > 0 && (
            <Button
              variant="outline"
              onClick={() => setSelectedRepos([])}
              disabled={deleting || loading}
            >
              Clear Selection
            </Button>
          )}
          <Button
            variant="outline"
            onClick={() => void fetchRepos()}
            disabled={loading || deleting}
          >
            <RefreshCw
              className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>

        {loading && !deleting ? (
          <div className="flex justify-center items-center h-40">
            <Loader2 className="animate-spin w-6 h-6 mr-2" /> Loading
            repositories...
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {repos.length === 0 ? (
              <div className="col-span-full text-center py-8">
                <p className="text-muted-foreground mb-4">
                  No repositories found.
                </p>
                <Button
                  variant="outline"
                  onClick={() => void fetchRepos()}
                  disabled={deleting || loading}
                  className="mt-2"
                >
                  Retry Fetch
                </Button>
              </div>
            ) : (
              repos.map((repo) => {
                const isSelected = selectedRepos.includes(repo.full_name);
                return (
                  <Card
                    key={repo.id}
                    className={`relative backdrop-blur-xs bg-card cursor-pointer border-2 transition-all duration-200 hover:shadow-md ${
                      isSelected
                        ? "border-destructive bg-destructive/10"
                        : "border-border hover:border-primary/30"
                    }`}
                    onClick={() =>
                      !deleting && !loading && toggleSelect(repo.full_name)
                    }
                  >
                    {isSelected && (
                      <CheckCircle className="absolute top-3 right-3 bg-background rounded-full p-1 text-destructive w-6 h-6" />
                    )}
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg truncate flex items-center gap-2">
                        <Github className="w-4 h-4 flex-shrink-0" />
                        <span className="truncate">{repo.name}</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-2">
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                        {repo.description || "No description available"}
                      </p>
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3" /> {repo.stargazers_count}
                          </span>
                          <span className="flex items-center gap-1">
                            <GitBranch className="w-3 h-3" /> {repo.forks_count}
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" /> {repo.watchers_count}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 text-xs">
                          <span className="flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" />{" "}
                            {repo.open_issues_count} issues
                          </span>
                          <span className="flex items-center gap-1">
                            <Code className="w-3 h-3" /> {repo.language || "N/A"}
                          </span>
                          <span className="flex items-center gap-1 text-xs">
                            <HardDrive className="w-3 h-3" />{" "}
                            {(repo.size / 1024).toFixed(1)} MB
                          </span>
                        </div>
                        <div className="flex items-center gap-2 pt-2 border-t">
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              repo.private
                                ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400"
                                : "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400"
                            }`}
                          >
                            {repo.private ? "Private" : "Public"}
                          </span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Calendar className="w-3 h-3" />{" "}
                            {new Date(repo.updated_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            )}
          </div>
        )}

        {deleting && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-background p-4 rounded-lg shadow-lg">
              <div className="flex items-center gap-2 text-destructive">
                <Loader2 className="animate-spin w-5 h-5" />
                <span>Processing deletions...</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
