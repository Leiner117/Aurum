import { memo } from "react";
import { cn } from "@/lib/utils";
import { CategoryIcon } from "@/components/categories/CategoryIcon";

interface TransactionListItemProps {
  description: string;
  meta: string;
  amount: string;
  isIncome?: boolean;
  categoryIcon?: string;
  categoryColor?: string;
  badge?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}

const FALLBACK_COLOR = "#64748b";

// One transaction row: category avatar, description + meta, tabular amount on the right
export const TransactionListItem = memo(function TransactionListItem({
  description,
  meta,
  amount,
  isIncome = false,
  categoryIcon = "ellipsis",
  categoryColor = FALLBACK_COLOR,
  badge,
  actions,
  className,
}: TransactionListItemProps) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
        style={{ backgroundColor: categoryColor + "22" }}
      >
        <CategoryIcon name={categoryIcon} className="h-4 w-4" color={categoryColor} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-[var(--color-foreground)]">{description}</p>
        <p className="mt-0.5 truncate text-xs text-[var(--color-muted-foreground)]">{meta}</p>
        {badge && <div className="mt-1">{badge}</div>}
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <span
          className={cn(
            "num text-sm font-semibold",
            isIncome ? "text-[var(--color-success-text)]" : "text-[var(--color-foreground)]"
          )}
        >
          {isIncome ? "+" : ""}
          {amount}
        </span>
        {actions}
      </div>
    </div>
  );
});
