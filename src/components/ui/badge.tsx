import type * as React from "react";
import { cn } from "@/lib/utils";

function Badge({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex w-fit shrink-0 items-center rounded-sm bg-highlight px-2 py-0.5 text-sm font-semibold whitespace-nowrap text-highlight-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
