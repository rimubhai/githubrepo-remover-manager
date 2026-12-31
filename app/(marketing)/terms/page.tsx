import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { RailSection } from "@/components/landing/RailSection";

const TERMS_SECTIONS = [
  {
    id: "01",
    label: "Authorized Use",
    title: "Manage only repositories you control",
    body: "You may only use Repo Manager to inspect, modify, archive, or delete GitHub repositories that you own or have explicit administrative authorization to manage. You are responsible for every action triggered under your authenticated GitHub session.",
  },
  {
    id: "02",
    label: "Irreversible Operations",
    title: "Permanent deletions & backup responsibility",
    body: "Deletions executed through the GitHub REST API are permanent and cannot be undone. Repo Manager provides staging lists, star warnings, a client-side mirror backup script (.sh), and typed confirmations as safeguards — but you remain solely responsible for verifying targets before confirming.",
  },
  {
    id: "03",
    label: "API Limits & Availability",
    title: "Subject to GitHub platform rules",
    body: "All fleet operations run against GitHub's official REST API and are subject to GitHub's rate limits, OAuth scope grants, branch protection rules, and organization policies. Some visibility changes or deletions may be declined by GitHub (for example, forks or plan restrictions).",
  },
  {
    id: "04",
    label: "License & Warranty",
    title: "Open source under Apache License 2.0",
    body: "Repo Manager is licensed under the Apache License, Version 2.0 and provided “as is” without warranties of any kind, express or implied. Neither the author nor contributors are liable for accidental repository deletion, downtime, or data loss arising from use of this tool.",
  },
] as const;

export default function TermsPage() {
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
          Terms of Service
        </p>

        <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-5xl">
          Simple, transparent terms.
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          By signing in with GitHub and using Repo Manager, you agree to the
          terms outlined below. Open source, stateless, and governed by the
          Apache License 2.0.
        </p>

        <div className="pattern-dots mt-8 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-hairline bg-surface/60 px-4 py-3 font-mono text-[11px]">
          <span className="text-accent-op">
            Updated Jan 2027 · Apache License 2.0
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/rimubhai/githubrepo-remover-manager/blob/main/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent-op"
            >
              LICENSE
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </a>
            <span className="text-border">·</span>
            <Link
              href="/privacy"
              className="inline-flex items-center gap-1 text-foreground transition-colors hover:text-accent-op"
            >
              Privacy Spec
              <ArrowUpRight className="h-3 w-3 opacity-60" />
            </Link>
          </div>
        </div>
      </RailSection>

      <RailSection index="01" label="Core Terms" withHatchDivider>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline md:grid-cols-2">
          {TERMS_SECTIONS.map((section) => (
            <div key={section.id} className="bg-canvas p-6">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                <span className="text-accent-op">{section.id}</span>
                <span className="mx-1.5 text-hairline-strong">/</span>
                {section.label}
              </p>
              <h2 className="mt-2 text-sm font-semibold tracking-tight text-foreground">
                {section.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </RailSection>

      <RailSection index="02" label="Changes & Contact" withHatchDivider>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-hairline bg-hairline md:grid-cols-2">
          <div className="bg-canvas p-6">
            <h2 className="text-sm font-semibold tracking-tight">
              Updates to these terms
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Terms may be updated as new fleet operations are added. Continued
              use of the workbench after an update constitutes acceptance of the
              revised terms. All changes are tracked publicly in Git history.
            </p>
          </div>

          <div className="bg-canvas p-6">
            <h2 className="text-sm font-semibold tracking-tight">
              Contact &amp; Security Reports
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              Questions or vulnerability reports can be sent directly via email
              or opened as an issue on GitHub.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
              <a
                href="mailto:rimux0x@proton.me"
                className="text-accent-op hover:underline"
              >
                rimux0x@proton.me
              </a>
              <span className="text-border">·</span>
              <a
                href="mailto:rimu_mutasim@yahoo.com"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                rimu_mutasim@yahoo.com
              </a>
              <span className="text-border">·</span>
              <a
                href="https://rimubhai.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                rimubhai.dev
              </a>
            </div>
          </div>
        </div>
      </RailSection>
    </>
  );
}
