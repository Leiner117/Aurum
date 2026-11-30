"use client";

import { Pencil, Trash2, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { IconButton } from "@/components/ui/IconButton";
import { cn } from "@/lib/utils";
import { STAGGER_MAX_ITEMS, STAGGER_STEP_MS } from "@/constants/motion.constants";
import { CategoryIcon } from "@/components/categories/CategoryIcon";
import { formatCurrency } from "@/lib/currency/format";
import { formatDate } from "@/lib/utils";
import type { RecurringExpenseWithCategory } from "@/types/recurring.types";

interface RecurringListProps {
  items: RecurringExpenseWithCategory[];
  onEdit: (item: RecurringExpenseWithCategory) => void;
  onDelete: (id: string) => void;
  onToggleActive: (id: string, isActive: boolean) => void;
}

const FREQUENCY_LABEL: Record<string, string> = {
  daily: "Daily",
  weekly: "Weekly",
  monthly: "Monthly",
  yearly: "Yearly",
  specific_day_monthly: "Monthly",
};

const ordinal = (n: number) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] ?? s[v] ?? s[0]);
};

const frequencyLabel = (item: { frequency: string; specific_day: number | null }) => {
  if (item.frequency === "specific_day_monthly" && item.specific_day != null) {
    return `Every ${ordinal(item.specific_day)}`;
  }
  return FREQUENCY_LABEL[item.frequency] ?? item.frequency;
};

export const RecurringList = ({
  items,
  onEdit,
  onDelete,
  onToggleActive,
}: RecurringListProps) => {
  return (
    <ul className="divide-y divide-[var(--color-border)] px-0">
      {items.map((item, index) => (
        <li
          key={item.id}
          className="cv-auto flex animate-rise-in items-start gap-3 px-4 py-4 transition-colors duration-150 hover:bg-[var(--color-surface-hover)]"
          style={{ animationDelay: `${Math.min(index, STAGGER_MAX_ITEMS) * STAGGER_STEP_MS}ms` }}
        >
          {/* Category icon */}
          <div
            className={cn(
              "mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-opacity duration-200",
              !item.is_active && "opacity-50"
            )}
            style={{
              backgroundColor: item.category
                ? `${item.category.color}22`
                : "var(--color-muted)",
            }}
          >
            {item.category ? (
              <CategoryIcon
                name={item.category.icon}
                color={item.category.color}
                className="h-4 w-4"
              />
            ) : (
              <RefreshCw className="h-4 w-4 text-[var(--color-muted-foreground)]" />
            )}
          </div>

          {/* Info */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-sm font-medium ${
                  item.is_active
                    ? "text-[var(--color-foreground)]"
                    : "text-[var(--color-muted-foreground)] line-through"
                }`}
              >
                {item.description}
              </span>
              <Badge variant={item.is_active ? "success" : "default"}>
                {item.is_active ? "Active" : "Paused"}
              </Badge>
            </div>
            <div className="num mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-[var(--color-muted-foreground)]">
              <span>{frequencyLabel(item)}</span>
              {item.category && <span>{item.category.name}</span>}
              <span>Next: {formatDate(item.next_date)}</span>
            </div>
          </div>

          {/* Amount + actions — stacked vertically on mobile, inline on desktop */}
          <div className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-0">
            <span className="num text-sm font-semibold text-[var(--color-foreground)] sm:mr-2">
              {formatCurrency(item.amount, item.currency)}
            </span>
            <div className="flex items-center">
              <IconButton
                label={item.is_active ? "Pause" : "Activate"}
                aria-pressed={item.is_active}
                onClick={() => onToggleActive(item.id, !item.is_active)}
              >
                <RefreshCw
                  className={cn(
                    "h-3.5 w-3.5 transition-[color,transform] duration-300 ease-out-soft",
                    item.is_active
                      ? "rotate-180 text-[var(--color-primary)]"
                      : "text-[var(--color-muted-foreground)]"
                  )}
                />
              </IconButton>
              <IconButton label="Edit" onClick={() => onEdit(item)}>
                <Pencil className="h-3.5 w-3.5" />
              </IconButton>
              <IconButton label="Delete" variant="danger" onClick={() => onDelete(item.id)}>
                <Trash2 className="h-3.5 w-3.5 text-[var(--color-danger)]" />
              </IconButton>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};
