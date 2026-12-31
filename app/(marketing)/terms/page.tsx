import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const TERMS = [
  {
    title: "1. Authorized Use",
    body: "You may only use Repo Manager to inspect and manage GitHub repositories that you own or have explicit administrative permission to modify.",
  },
  {
    title: "2. Irreversible Actions",
    body: "Repository deletion executed through the GitHub REST API is permanent. While Repo Manager provides staging lists, star warnings, and typed confirmations, you remain responsible for verifying selected targets before execution.",
  },
  {
    title: "3. GitHub API Limits",
    body: "Operations are subject to GitHub's REST API rate limits, permission scopes, and organization policies. Some visibility changes or deletions may be blocked by GitHub (for example, forks or plan restrictions).",
  },
  {
    title: "4. As-Is Warranty",
    body: "This tool is provided as-is without warranties of any kind. We are not liable for accidental repository deletion, downtime, or data loss resulting from use of the service.",
  },
  {
    title: "5. Contact",
    body: "Questions or security reports can be sent to rimux0x@proton.me or opened as an issue on the GitHub repository.",
  },
] as const;

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-8 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to overview
      </Link>

      <header className="border-b border-hairline pb-8">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
          Terms of Service
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          Simple, transparent terms.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          By signing in with GitHub and using Repo Manager, you agree to the
          terms below.
        </p>
      </header>

      <div className="divide-y divide-hairline">
        {TERMS.map((item) => (
          <section key={item.title} className="py-7">
            <h2 className="text-base font-semibold tracking-tight">
              {item.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
              {item.body}
            </p>
          </section>
        ))}
      </div>

      <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-6 font-mono text-xs text-muted-foreground">
        <span>Updated December 2026</span>
        <Link href="/privacy" className="transition-colors hover:text-foreground">
          Privacy Policy
        </Link>
      </footer>
    </article>
  );
}
