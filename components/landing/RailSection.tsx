import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface RailSectionProps {
  id?: string;
  index?: string;
  label?: string;
  withHatchDivider?: boolean;
  className?: string;
  children: ReactNode;
}

function Crosshair({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -top-[0.5px] z-10 h-[9px] w-[9px] -translate-y-1/2",
        side === "left"
          ? "-left-[0.5px] -translate-x-1/2"
          : "-right-[0.5px] translate-x-1/2"
      )}
    >
      {/* Horizontal arm — pixel-exact 1px line */}
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-hairline-strong" />
      {/* Vertical arm — pixel-exact 1px line */}
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-hairline-strong" />
    </span>
  );
}

export function RailSection({
  id,
  index,
  label,
  withHatchDivider = false,
  className,
  children,
}: RailSectionProps) {
  return (
    <>
      {withHatchDivider && (
        <div
          aria-hidden="true"
          className="relative border-b border-hairline"
        >
          <div className="pattern-hatch relative mx-auto h-5 max-w-6xl border-x border-hairline">
            <Crosshair side="left" />
            <Crosshair side="right" />
          </div>
        </div>
      )}

      <section id={id} className="relative border-b border-hairline">
        <div
          className={cn(
            "relative mx-auto max-w-6xl border-x border-hairline px-5 py-12 sm:px-8 sm:py-16",
            className
          )}
        >
          <Crosshair side="left" />
          <Crosshair side="right" />

          {index && label && (
            <div className="mb-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              <span className="text-accent-op">{index}</span>
              <span className="h-px w-6 bg-hairline-strong" />
              <span>{label}</span>
            </div>
          )}

          {children}
        </div>
      </section>
    </>
  );
}
