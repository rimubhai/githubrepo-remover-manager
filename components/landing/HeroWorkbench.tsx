"use client";

import Link from "next/link";
import { ArrowDown, ArrowRight, Github } from "lucide-react";
import { signIn, useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { RailSection } from "./RailSection";
import { InteractiveDemo } from "./InteractiveDemo";

export function HeroWorkbench() {
  const { data: session, isPending } = useSession();

  const handleConnect = () => {
    void signIn.social({
      provider: "github",
      callbackURL: "/dashboard",
    });
  };

  return (
    <RailSection className="pb-12 pt-10 sm:pb-16 sm:pt-14">
      <div className="mb-8 max-w-3xl">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
          <span className="text-accent-op">00</span>
          <span className="mx-2 text-hairline-strong">//</span>
          GitHub Fleet Control Plane
        </p>

        <h1 className="mt-3 text-4xl font-semibold leading-[0.98] tracking-[-0.045em] text-foreground sm:text-5xl lg:text-[58px]">
          Bulk-manage 1,000 GitHub repos without leaving the keyboard.
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          Toggle visibility, archive, generate mirror backups, and execute
          staged deletions. Zero database. Zero tokens in browser JavaScript.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          {!isPending && session?.user ? (
            <Button size="sm" asChild className="gap-1.5">
              <Link href="/dashboard">
                Open Workbench
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          ) : (
            <>
              <Button size="sm" onClick={handleConnect} className="gap-2">
                <Github className="h-3.5 w-3.5" />
                Connect GitHub
              </Button>
              <Button
                variant="ghost"
                size="sm"
                asChild
                className="gap-1.5 text-muted-foreground hover:text-foreground"
              >
                <a href="#sandbox">
                  Try sandbox
                  <ArrowDown className="h-3.5 w-3.5" />
                </a>
              </Button>
            </>
          )}
        </div>
      </div>

      <InteractiveDemo />
    </RailSection>
  );
}
