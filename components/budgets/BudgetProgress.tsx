import { cn } from "@/lib/utils";
import { ProgressBar } from "@/components/ui/ProgressBar";
import type { BudgetSummary } from "@/types/budget.types";

interface BudgetProgressProps {
  summary: BudgetSummary;
  className?: string;
}

const STATUS_FILL: Record<string, string> = {
  ok: "bg-[var(--color-success)]",
  warning: "bg-[var(--color-warning)]",
  exceeded: "bg-[var(--color-danger)]",
};

export const BudgetProgress = ({ summary, className }: BudgetProgressProps) => {
  return (
    <div className={cn("space-y-1.5", className)}>
      {/* Labels row */}
      <div className="num flex items-center justify-between text-xs text-[var(--color-muted-foreground)]">
        <span>{Math.round(summary.percentage)}% used</span>
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-px bg-[var(--color-muted-foreground)] opacity-50" />
          <span>{summary.alert_threshold}% alert</span>
        </div>
      </div>
      {/* Track with the alert threshold marked */}
      <ProgressBar
        value={summary.percentage}
        marker={summary.alert_threshold}
        fillClassName={STATUS_FILL[summary.status]}
        label={`${summary.category_name} budget used`}
      />
    </div>
  );
};
