"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Github } from "lucide-react";
import { Star } from "lucide-react";

export function GitHubStars() {
  const [stars, setStars] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function fetchStars() {
      try {
        const res = await fetch(
          "https://api.github.com/repos/rimu-7/githubrepo-remover-manager"
        );

        // FIX: Don't throw error. If limit hit (403) or not found (404), use fallback.
        if (!res.ok) {
          console.warn(
            "GitHub API limit hit or repo not found. Using fallback."
          );
          if (!cancelled) setStars(0);
          return;
        }

        const data = await res.json();
        if (!cancelled) {
          setStars(data.stargazers_count);
        }
      } catch (error) {
        // Silently handle network errors (e.g., AdBlockers)
        if (!cancelled) setStars(0);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    fetchStars();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <TooltipProvider>
      <Tooltip delayDuration={200}>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="group flex py-2 items-center gap-2 border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-300"
            asChild
          >
            <a
              href="https://github.com/rimu-7/githubrepo-remover-manager"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="w-4 h-4" />

              <span className="font-semibold text-zinc-700 dark:text-zinc-300 group-hover:text-black dark:group-hover:text-white transition-colors">
                Star
              </span>

              <span className="h-4 w-px bg-zinc-300 dark:bg-zinc-700 mx-1" />

              <span className="text-[13px] flex items-center font-mono tabular-nums text-zinc-600 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white transition-colors min-w-[20px] text-center">
                {isLoading ? (
                  <span className="inline-block h-3 w-4 animate-pulse bg-zinc-300 dark:bg-zinc-700 rounded align-middle" />
                ) : (
                  Intl.NumberFormat("en-US", {
                    notation: "compact",
                    compactDisplay: "short",
                  }).format(stars || 0)
                )}
              </span>
            </a>
          </Button>
        </TooltipTrigger>

        <TooltipContent className="font-medium">
          {isLoading
            ? "Loading..."
            : `${(stars || 0).toLocaleString()} stars on GitHub`}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
