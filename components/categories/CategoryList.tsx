"use client";

import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { IconButton } from "@/components/ui/IconButton";
import { STAGGER_MAX_ITEMS, STAGGER_STEP_MS } from "@/constants/motion.constants";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { CategoryIcon } from "./CategoryIcon";
import { CategoryForm } from "./CategoryForm";
import type { Category, UpdateCategoryInput } from "@/types/category.types";
import type { CategoryInput } from "@/lib/validators";

interface CategoryListProps {
  categories: Category[];
  isLoading: boolean;
  onUpdate: (data: UpdateCategoryInput) => Promise<boolean>;
  onDelete: (id: string) => Promise<boolean>;
}

export const CategoryList = ({
  categories,
  isLoading,
  onUpdate,
  onDelete,
}: CategoryListProps) => {
  const [editTarget, setEditTarget] = useState<Category | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Category | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const handleUpdate = async (data: CategoryInput) => {
    if (!editTarget) return;
    setActionLoading(true);
    const ok = await onUpdate({ id: editTarget.id, ...data });
    setActionLoading(false);
    if (ok) setEditTarget(null);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setActionLoading(true);
    const ok = await onDelete(deleteTarget.id);
    setActionLoading(false);
    if (ok) setDeleteTarget(null);
  };

  return (
    <>
      <ul className="divide-y divide-[var(--color-border)]">
        {categories.map((cat, index) => (
          <li
            key={cat.id}
            className="cv-auto flex animate-rise-in items-center gap-2 py-3"
            style={{ animationDelay: `${Math.min(index, STAGGER_MAX_ITEMS) * STAGGER_STEP_MS}ms` }}
          >
            {/* Icon bubble */}
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundColor: cat.color + "22" }}
            >
              <CategoryIcon name={cat.icon} className="h-4 w-4" color={cat.color} />
            </div>

            {/* Name */}
            <span className="min-w-0 flex-1 truncate text-sm font-medium text-[var(--color-foreground)]">
              {cat.name}
            </span>

            {/* Type badge */}
            <Badge variant={cat.type === "income" ? "success" : "default"}>
              {cat.type === "income" ? "Income" : "Expense"}
            </Badge>
            {/* Default badge — hidden on mobile to save space */}
            {cat.is_default && (
              <Badge variant="default" className="hidden sm:inline-flex">Default</Badge>
            )}

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-1">
              <IconButton label="Edit category" onClick={() => setEditTarget(cat)} disabled={isLoading}>
                <Pencil className="h-3.5 w-3.5" />
              </IconButton>
              <IconButton
                label="Delete category"
                variant="danger"
                onClick={() => setDeleteTarget(cat)}
                disabled={isLoading}
              >
                <Trash2 className="h-3.5 w-3.5 text-[var(--color-danger)]" />
              </IconButton>
            </div>
          </li>
        ))}
      </ul>

      {/* Edit modal */}
      <Modal
        isOpen={!!editTarget}
        onClose={() => setEditTarget(null)}
        title="Edit category"
        size="sm"
      >
        <CategoryForm
          category={editTarget ?? undefined}
          isLoading={actionLoading}
          onSubmit={handleUpdate}
          onCancel={() => setEditTarget(null)}
        />
      </Modal>

      {/* Delete confirmation modal */}
      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete category"
        size="sm"
      >
        <p className="text-sm text-[var(--color-muted-foreground)]">
          Are you sure you want to delete{" "}
          <strong className="text-[var(--color-foreground)]">{deleteTarget?.name}</strong>?
          Expenses linked to this category will be uncategorized.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setDeleteTarget(null)} disabled={actionLoading}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete} isLoading={actionLoading}>
            Delete
          </Button>
        </div>
      </Modal>
    </>
  );
};
