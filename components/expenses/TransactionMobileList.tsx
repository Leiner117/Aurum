"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { IconButton } from "@/components/ui/IconButton";
import { SkeletonList } from "@/components/ui/Skeleton";
import { formatCurrency } from "@/lib/currency/format";
import { cn, formatDate } from "@/lib/utils";
import { STAGGER_MAX_ITEMS, STAGGER_STEP_MS } from "@/constants/motion.constants";
import type { ExpenseWithCategory } from "@/types/expense.types";
import { ExpenseRowActions } from "./ExpenseRowActions";
import { TransactionListItem } from "./TransactionListItem";

interface TransactionMobileListProps {
  expenses: ExpenseWithCategory[];
  isInitialLoading: boolean;
  isRefreshing: boolean;
  emptyState: React.ReactNode;
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onEdit: (expense: ExpenseWithCategory) => void;
  onDelete: (expense: ExpenseWithCategory) => void;
}

export const TransactionMobileList = ({
  expenses,
  isInitialLoading,
  isRefreshing,
  emptyState,
  currentPage,
  totalPages,
  totalCount,
  pageSize,
  onPageChange,
  onEdit,
  onDelete,
}: TransactionMobileListProps) => {
  if (isInitialLoading) return <SkeletonList rows={6} />;
  if (expenses.length === 0) return <>{emptyState}</>;

  return (
    <div className="space-y-3">
      <ul
        className={cn(
          "divide-y divide-[var(--color-border)] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-e1 transition-opacity duration-200",
          isRefreshing && "opacity-60"
        )}
      >
        {expenses.map((exp, index) => (
          <li
            key={exp.id}
            className="cv-auto animate-rise-in px-4 py-3"
            style={{ animationDelay: `${Math.min(index, STAGGER_MAX_ITEMS) * STAGGER_STEP_MS}ms` }}
          >
            <TransactionListItem
              description={exp.description}
              meta={`${exp.category?.name ?? "Uncategorized"} · ${formatDate(exp.date)}`}
              amount={formatCurrency(exp.amount, exp.currency)}
              isIncome={exp.type === "income"}
              categoryIcon={exp.category?.icon}
              categoryColor={exp.category?.color}
              badge={exp.is_recurring ? <Badge variant="info" className="text-xs">Recurring</Badge> : undefined}
              actions={<ExpenseRowActions expense={exp} onEdit={onEdit} onDelete={onDelete} />}
            />
          </li>
        ))}
      </ul>

      {totalCount > 0 && (
        <div className="num flex items-center justify-between px-1 text-sm text-[var(--color-muted-foreground)]">
          <span>
            {(currentPage - 1) * pageSize + 1}–{Math.min(currentPage * pageSize, totalCount)} of {totalCount}
          </span>
          <div className="flex items-center gap-1">
            <IconButton label="Previous page" onClick={() => onPageChange(currentPage - 1)} disabled={currentPage <= 1}>
              <ChevronLeft className="h-4 w-4" />
            </IconButton>
            <span className="px-1 font-medium text-[var(--color-foreground)]">
              {currentPage} / {totalPages}
            </span>
            <IconButton label="Next page" onClick={() => onPageChange(currentPage + 1)} disabled={currentPage >= totalPages}>
              <ChevronRight className="h-4 w-4" />
            </IconButton>
          </div>
        </div>
      )}
    </div>
  );
};
