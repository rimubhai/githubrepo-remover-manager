import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { RailSection } from "@/components/landing/RailSection";

const SCOPES = [
  {
    scope: "read:user",
    access: "Read-only",
    reason: "Displays your name and GitHub handle in the workbench.",
  },
  {
    scope: "user:email",
    access: "Read-only",
    reason: "Required by Better Auth to identify your session.",
  },
  {
    scope: "repo",
    access: "Read / Write",
    reason:
      "Lists public & private repos, toggles visibility, and archives repositories.",
  },
  {
    scope: "delete_repo",
    access: "Destructive",
    reason:
      "Executes deletions you explicitly stage and confirm in the delete dialog.",
  },
] as const;

const DATA_MATRIX = [
  {
    item: "GitHub OAuth token",
    stored: "Encrypted cookie only",
    where: "AES-256-GCM httpOnly cookie (server-decrypted)",
  },
  {
    item: "Session identity",
    stored: "Encrypted cookie only",
    where: "Better Auth JWE cookie (7-day TTL)",
  },
  {
    item: "Repository metadata",
    stored: "Never persisted",
    where: "Fetched live per request; discarded on tab close",
  },
  {
    item: "Passwords / DB records",
    stored: "None",
    where: "Application operates with zero database",
  },
  {
    item: "Analytics / tracking",
    stored: "None",
    where: "No third-party trackers or ad pixels",
  },
] as const;

const SOURCE_FILES = [
  {
    label: "lib/auth.ts",
    href: "https://github.com/rimubhai/githubrepo-remover-manager/blob/main/lib/auth.ts",
  },
  {
    label: "lib/github/guard.ts",
    href: "https://github.com/rimubhai/githubrepo-remover-manager/blob/main/lib/github/guard.ts",
  },
  {
    label: "next.config.ts",
    href: "https://github.com/rimubhai/githubrepo-remover-manager/blob/main/next.config.ts",
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <RailSection className="pb-12 pt-10 sm:pb-14 sm:pt-14">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Overview
        </Link>

        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span className="text-accent-op">00</span>
          <span className="mx-2 text-hairline-strong">//</span>
          Privacy &amp; Security Specification
        </p>

        <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl">
          Zero database. Zero token exposure.
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          Repo Manager is a stateless control plane between your browser and the
          GitHub REST API. Nothing about your account or repositories is written
          to a server database, log store, or third-party tracker.
        </p>

        <div className="pattern-dots mt-8 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-hairline bg-surface/60 px-4 py-3 font-mono text-[11px]">
          <span className="text-accent-op">
            Updated Dec 2026 · Stateless JWE + AES-256-GCM
          </span>
          <div className="flex flex-wrap items-center gap-3">
            {SOURCE_FILES.map((file) => (
              <a
                key={file.label}
                href={file.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent-op"
              >
                {file.label}
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            ))}
          </div>
        </div>
      </RailSection>

      <RailSection index="01" label="OAuth Scopes" withHatchDivider>
        <p className="mb-5 text-sm text-muted-foreground">
          When you sign in with GitHub, only the four scopes required for fleet
          management are requested:
        </p>

        <div className="instrument-frame overflow-hidden rounded-lg">
          <div className="hidden grid-cols-12 border-b border-hairline bg-surface px-4 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground sm:grid">
            <div className="col-span-3">Scope</div>
            <div className="col-span-3">Access</div>
            <div className="col-span-6">Reason</div>
          </div>
          <div className="divide-y divide-hairline bg-canvas">
            {SCOPES.map((item) => (
              <div
                key={item.scope}
                className="grid grid-cols-1 gap-1.5 px-4 py-3.5 text-sm sm:grid-cols-12 sm:items-center sm:gap-3 sm:py-3 sm:text-xs"
              >
                <div className="font-mono font-semibold text-foreground sm:col-span-3">
                  {item.scope}
                </div>
                <div className="sm:col-span-3">
                  <span
                    className={`inline-flex rounded px-1.5 py-0.5 font-mono text-[10.5px] ${
                      item.access === "Destructive"
                        ? "bg-danger-op/12 text-danger-op"
                        : item.access === "Read / Write"
                          ? "bg-warn-op/12 text-warn-op"
                          : "bg-accent-soft text-accent-op"
                    }`}
                  >
                    {item.access}
                  </span>
                </div>
                <div className="text-muted-foreground sm:col-span-6">
                  {item.reason}
                </div>
              </div>
            ))}
          </div>
        </div>
      </RailSection>

      <RailSection index="02" label="Data Handling Matrix" withHatchDivider>
        <div className="instrument-frame overflow-hidden rounded-lg">
          <div className="hidden grid-cols-12 border-b border-hairline bg-surface px-4 py-2.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground sm:grid">
            <div className="col-span-4">Data type</div>
            <div className="col-span-3">Persistence</div>
            <div className="col-span-5">Location</div>
          </div>
          <div className="divide-y divide-hairline bg-canvas">
            {DATA_MATRIX.map((row) => (
              <div
                key={row.item}
                className="grid grid-cols-1 gap-1 px-4 py-3.5 text-sm sm:grid-cols-12 sm:items-center sm:gap-3 sm:py-3 sm:text-xs"
              >
                <div className="font-medium text-foreground sm:col-span-4">
                  {row.item}
                </div>
                <div className="font-mono text-xs text-accent-op sm:col-span-3">
                  {row.stored}
                </div>
                <div className="text-muted-foreground sm:col-span-5">
                  {row.where}
                </div>
              </div>
            ))}
          </div>
        </div>
      </RailSection>

      <RailSection index="03" label="Safeguards & Revocation" withHatchDivider>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline md:grid-cols-2">
          <div className="bg-canvas p-6">
            <h2 className="text-sm font-semibold tracking-tight">
              Cookies, CSRF &amp; Rate Limits
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              All cookies carry{" "}
              <code className="font-mono text-foreground">httpOnly</code>,{" "}
              <code className="font-mono text-foreground">SameSite=Lax</code>,
              and <code className="font-mono text-foreground">Secure</code> in
              production. Mutating routes enforce Same-Origin CSRF checks, Zod
              validation, per-user rate limiting, and a hard cap of 50 repos per
              batch.
            </p>
          </div>

          <div className="bg-canvas p-6">
            <h2 className="text-sm font-semibold tracking-tight">
              Revoke Access Anytime
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Signing out immediately clears your session and OAuth cookies. To
              permanently revoke the grant, remove Repo Manager from your GitHub
              Authorized OAuth Apps.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-[11px]">
              <a
                href="https://github.com/settings/applications"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-accent-op hover:underline"
              >
                github.com/settings/applications
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted-foreground">
          <span>Contact:</span>
          <a
            href="mailto:rimux0x@proton.me"
            className="transition-colors hover:text-foreground"
          >
            rimux0x@proton.me
          </a>
          <span className="text-border">·</span>
          <a
            href="mailto:rimu_mutasim@yahoo.com"
            className="transition-colors hover:text-foreground"
          >
            rimu_mutasim@yahoo.com
          </a>
          <span className="text-border">·</span>
          <a
            href="https://rimubhai.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            rimubhai.dev
          </a>
        </div>
      </RailSection>
    </>
  );
}
