import Link from "next/link";
import { Github, Globe, Mail, Twitter } from "lucide-react";

const LINKS = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline bg-canvas">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 border-x border-hairline px-5 py-9 sm:flex-row sm:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <span className="font-mono text-xs font-semibold tracking-tight">
            REPO MANAGER
          </span>
          <p className="text-xs text-muted-foreground">
            © {year}{" "}
            <a
              href="https://rimubhai.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-foreground transition-colors hover:text-accent-op"
            >
              rimubhai
            </a>
            . Zero-DB GitHub fleet control plane.
          </p>
        </div>

        <div className="flex items-center gap-6">
          <nav className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="h-4 w-px bg-hairline" />

          <div className="flex items-center gap-3 text-muted-foreground">
            <a
              href="https://github.com/rimubhai/githubrepo-remover-manager"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-foreground"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://x.com/rimubhai_"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="transition-colors hover:text-foreground"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href="https://rimubhai.dev"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Website"
              className="transition-colors hover:text-foreground"
            >
              <Globe className="h-4 w-4" />
            </a>
            <a
              href="mailto:rimux0x@proton.me"
              aria-label="Email"
              className="transition-colors hover:text-foreground"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
