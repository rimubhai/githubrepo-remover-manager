"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { RailSection } from "./RailSection";

const NODES = [
  {
    id: "01",
    title: "Browser",
    spec: "0 tokens",
    detail:
      "React Server Components and thin client islands. The GitHub OAuth access token is never serialized into props, sessionStorage, or client JS.",
  },
  {
    id: "02",
    title: "Cookie",
    spec: "AES-256-GCM + JWE",
    detail:
      "Better Auth stores both the session and OAuth account payload inside encrypted httpOnly, SameSite=Lax, Secure cookies with zero database.",
  },
  {
    id: "03",
    title: "Server Proxy",
    spec: "Zod + Origin CSRF",
    detail:
      "Every /api/github/* route verifies Same-Origin, session auth, per-user sliding-window rate limits, and strict owner/repo Zod schemas.",
  },
  {
    id: "04",
    title: "GitHub REST",
    spec: "Concurrency 5",
    detail:
      "Bounded worker pool with automatic Retry-After backoff on 429/503 responses and a hard safety cap of 50 repositories per batch.",
  },
] as const;

const SOURCE_LINKS = [
  {
    label: "lib/auth.ts",
    href: "https://github.com/rimubhai/githubrepo-remover-manager/blob/main/lib/auth.ts",
  },
  {
    label: "lib/github.ts",
    href: "https://github.com/rimubhai/githubrepo-remover-manager/blob/main/lib/github.ts",
  },
  {
    label: "api/github/delete/route.ts",
    href: "https://github.com/rimubhai/githubrepo-remover-manager/blob/main/app/api/github/delete/route.ts",
  },
] as const;

export function SecurityCircuit() {
  const [activeId, setActiveId] = useState<string>("01");
  const activeNode = NODES.find((n) => n.id === activeId) ?? NODES[0];

  return (
    <RailSection index="02" label="Security Blueprint" withHatchDivider>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
          Inspectable token isolation from click to GitHub API.
        </h2>
        <span className="font-mono text-[11px] text-accent-op">
          Auditable in 3 files · Zero database
        </span>
      </div>

      {/* 4-node horizontal schematic pipeline */}
      <div className="instrument-frame overflow-hidden rounded-lg">
        <div className="grid grid-cols-1 divide-y divide-hairline md:grid-cols-4 md:divide-x md:divide-y-0">
          {NODES.map((node) => {
            const isActive = node.id === activeId;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveId(node.id)}
                onMouseEnter={() => setActiveId(node.id)}
                className={`group relative flex flex-col gap-1.5 p-4 text-left transition-colors ${
                  isActive
                    ? "bg-accent-soft"
                    : "bg-canvas hover:bg-surface"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span
                    className={
                      isActive ? "text-accent-op font-semibold" : "text-muted-foreground"
                    }
                  >
                    NODE {node.id}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isActive ? "bg-accent-op" : "bg-hairline-strong"
                    }`}
                  />
                </div>
                <p className="text-sm font-semibold tracking-tight text-foreground">
                  {node.title}
                </p>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {node.spec}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active node guarantee readout */}
        <div className="border-t border-hairline bg-surface px-4 py-3.5 font-mono text-xs leading-relaxed text-muted-foreground">
          <span className="mr-2 font-semibold text-accent-op">
            [{activeNode.id} · {activeNode.title}]
          </span>
          <span className="text-foreground/90">{activeNode.detail}</span>
        </div>

        {/* Source verification bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline bg-canvas px-4 py-3 font-mono text-[11px]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-muted-foreground">Audit source:</span>
            {SOURCE_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent-op"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            ))}
          </div>
          <Link
            href="/privacy"
            className="text-accent-op transition-opacity hover:opacity-80"
          >
            Full security spec →
          </Link>
        </div>
      </div>
    </RailSection>
  );
}
