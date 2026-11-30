"use client";

import { memo } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import type { ExpenseWithCategory } from "@/types/expense.types";

interface ExpenseRowActionsProps {
  expense: ExpenseWithCategory;
  onEdit: (expense: ExpenseWithCategory) => void;
  onDelete: (expense: ExpenseWithCategory) => void;
}

// Edit/delete triggers for a row. The modals live once at page level (ExpenseActionModals).
export const ExpenseRowActions = memo(function ExpenseRowActions({
  expense,
  onEdit,
  onDelete,
}: ExpenseRowActionsProps) {
  return (
    <div className="flex items-center justify-end gap-1">
      <IconButton label="Edit expense" onClick={() => onEdit(expense)}>
        <Pencil className="h-3.5 w-3.5" />
      </IconButton>
      <IconButton label="Delete expense" variant="danger" onClick={() => onDelete(expense)}>
        <Trash2 className="h-3.5 w-3.5 text-[var(--color-danger)]" />
      </IconButton>
    </div>
  );
});
