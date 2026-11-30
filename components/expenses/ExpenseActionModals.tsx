"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ExpenseForm } from "./ExpenseForm";
import type { ExpenseWithCategory, UpdateExpenseInput } from "@/types/expense.types";
import type { Category } from "@/types/category.types";
import type { Account } from "@/types/account.types";
import type { ExpenseInput } from "@/lib/validators";

interface ExpenseActionModalsProps {
  editing: ExpenseWithCategory | null;
  deleting: ExpenseWithCategory | null;
  onCloseEdit: () => void;
  onCloseDelete: () => void;
  categories: Category[];
  accounts?: Account[];
  onUpdate: (data: UpdateExpenseInput) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
}

// Single edit + delete-confirmation modal pair shared by every row of the page
export const ExpenseActionModals = ({
  editing,
  deleting,
  onCloseEdit,
  onCloseDelete,
  categories,
  accounts = [],
  onUpdate,
  onDelete,
}: ExpenseActionModalsProps) => {
  const [isActionLoading, setIsActionLoading] = useState(false);

  const handleUpdate = async (data: ExpenseInput) => {
    if (!editing) return;
    setIsActionLoading(true);
    const ok = await onUpdate({ id: editing.id, ...data });
    setIsActionLoading(false);
    if (ok) onCloseEdit();
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setIsActionLoading(true);
    const ok = await onDelete(deleting.id);
    setIsActionLoading(false);
    if (ok) onCloseDelete();
  };

  return (
    <>
      <Modal isOpen={!!editing} onClose={onCloseEdit} title="Edit expense">
        {editing && (
          <ExpenseForm
            key={editing.id}
            expense={editing}
            categories={categories}
            accounts={accounts}
            isLoading={isActionLoading}
            onSubmit={handleUpdate}
            onCancel={onCloseEdit}
          />
        )}
      </Modal>

      <Modal isOpen={!!deleting} onClose={onCloseDelete} title="Delete expense" size="sm">
        {deleting && (
          <>
            <p className="text-sm text-[var(--color-muted-foreground)]">
              Are you sure you want to delete{" "}
              <strong className="text-[var(--color-foreground)]">{deleting.description}</strong>?
            </p>
            <div className="mt-4 flex justify-end gap-2">
              <Button variant="secondary" onClick={onCloseDelete} disabled={isActionLoading}>
                Cancel
              </Button>
              <Button variant="danger" onClick={handleDelete} isLoading={isActionLoading}>
                Delete
              </Button>
            </div>
          </>
        )}
      </Modal>
    </>
  );
};
