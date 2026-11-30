import { Target } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonCard } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";
import { STAGGER_MAX_ITEMS, STAGGER_STEP_MS } from "@/constants/motion.constants";
import type { BudgetSummary, UpdateBudgetInput } from "@/types/budget.types";
import type { Category } from "@/types/category.types";
import { BudgetCard } from "./BudgetCard";

interface BudgetGridProps {
  summaries: BudgetSummary[];
  categories: Category[];
  isInitialLoading: boolean;
  isRefreshing: boolean;
  emptyLabel: string;
  onCreate: () => void;
  onUpdate: (data: UpdateBudgetInput) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
}

// Skeletons on first load, empty state, or the cards (dimmed while refreshing cached data)
export const BudgetGrid = ({
  summaries,
  categories,
  isInitialLoading,
  isRefreshing,
  emptyLabel,
  onCreate,
  onUpdate,
  onDelete,
}: BudgetGridProps) => {
  if (isInitialLoading) {
    return (
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (summaries.length === 0) {
    return (
      <EmptyState
        icon={<Target className="h-6 w-6" />}
        title={emptyLabel}
        description="Create a budget to track spending limits by category."
        actionLabel="New budget"
        onAction={onCreate}
      />
    );
  }

  return (
    <div
      className={cn(
        "grid gap-4 transition-opacity duration-200 sm:grid-cols-2 lg:grid-cols-3",
        isRefreshing && "opacity-60"
      )}
    >
      {summaries.map((summary, index) => (
        <div
          key={summary.id}
          className="animate-rise-in"
          style={{ animationDelay: `${Math.min(index, STAGGER_MAX_ITEMS) * STAGGER_STEP_MS}ms` }}
        >
          <BudgetCard summary={summary} categories={categories} onUpdate={onUpdate} onDelete={onDelete} />
        </div>
      ))}
    </div>
  );
};
