"use client";

import { useEffect, useState } from "react";
import { Github, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GitHubRepoStarsResponse {
  stargazers_count?: number;
}

export function GitHubStars() {
  const [stars, setStars] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchStars() {
      try {
        const res = await fetch(
          "https://api.github.com/repos/rimubhai/githubrepo-remover-manager"
        );
        if (!res.ok) return;
        const data = (await res.json()) as GitHubRepoStarsResponse;
        if (!cancelled && typeof data.stargazers_count === "number") {
          setStars(data.stargazers_count);
        }
      } catch {
        // Ignore network errors silently
      }
    }

    void fetchStars();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Button
      variant="outline"
      size="sm"
      asChild
      className="gap-1.5 font-normal text-muted-foreground hover:text-foreground"
    >
      <a
        href="https://github.com/rimubhai/githubrepo-remover-manager"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Github className="h-3.5 w-3.5" />
        <span>Star</span>
        {stars !== null && (
          <>
            <span className="h-3.5 w-px bg-border mx-0.5" />
            <span className="inline-flex items-center gap-1 font-mono text-xs tabular-nums text-foreground">
              <Star className="h-3 w-3 fill-current opacity-70" />
              {Intl.NumberFormat("en-US", {
                notation: "compact",
                compactDisplay: "short",
              }).format(stars)}
            </span>
          </>
        )}
      </a>
    </Button>
  );
}
