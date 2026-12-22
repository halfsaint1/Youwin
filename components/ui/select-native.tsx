import * as React from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

/** Styled native select — accessible and dependency-free. */
function SelectNative({
  className,
  children,
  ...props
}: React.ComponentProps<"select">) {
  return (
    <div className="relative min-w-0">
      <select
        data-slot="select"
        className={cn(
          "flex h-12 min-w-0 w-full appearance-none [-webkit-appearance:none] [-moz-appearance:none] bg-none rounded-lg border border-[#828d85] bg-white px-4 pr-10 text-[0.97rem] text-ink aria-invalid:border-destructive transition-colors duration-150 hover:border-ink/60 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/15 disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}

export { SelectNative };
