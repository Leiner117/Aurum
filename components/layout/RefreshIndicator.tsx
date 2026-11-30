"use client";

import { cn } from "@/lib/utils";
import { useRefreshIndicatorViewModel } from "@/viewModels/useRefreshIndicatorViewModel";

// Thin gold bar under the header while cached data refreshes in the background
export const RefreshIndicator = () => {
  const { isVisible } = useRefreshIndicatorViewModel();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-x-0 top-[calc(3.5rem+env(safe-area-inset-top))] z-30 h-0.5 overflow-hidden transition-opacity duration-300",
        isVisible ? "opacity-100" : "opacity-0"
      )}
    >
      <div className="h-full w-1/3 animate-refresh rounded-full bg-[var(--color-primary)]" />
    </div>
  );
};
