import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-9 w-full min-w-0 rounded-md border border-hairline bg-canvas px-3 py-2 text-sm leading-normal text-foreground shadow-xs transition-[color,border-color,box-shadow] outline-none placeholder:text-muted-foreground/70 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "focus-visible:border-accent-op/60 focus-visible:ring-2 focus-visible:ring-accent-op/20",
        "aria-invalid:border-danger-op aria-invalid:ring-danger-op/20",
        className
      )}
      {...props}
    />
  );
}

export { Input };
