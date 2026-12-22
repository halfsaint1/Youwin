import * as React from "react";

import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-12 min-w-0 w-full rounded-lg border border-[#828d85] bg-white px-4 py-2 text-[0.97rem] text-ink aria-invalid:border-destructive transition-colors duration-150 placeholder:text-muted-foreground/80 hover:border-ink/60 focus-visible:border-brand focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand/15 disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
