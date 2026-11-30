"use client";

import { useState } from "react";
import { Plus, RefreshCw, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonRow } from "@/components/ui/Skeleton";
import { Badge } from "@/components/ui/Badge";
import { RecurringList } from "@/components/recurring/RecurringList";
import { RecurringForm } from "@/components/recurring/RecurringForm";
import { useRecurringViewModel } from "@/viewModels/useRecurringViewModel";
import { useCategoriesViewModel } from "@/viewModels/useCategoriesViewModel";
import { useCurrencyViewModel } from "@/viewModels/useCurrencyViewModel";
import { useAccountsViewModel } from "@/viewModels/useAccountsViewModel";
import { useToast } from "@/providers/ToastProvider";
import type { RecurringExpenseInput } from "@/lib/validators";
import type { RecurringExpenseWithCategory } from "@/types/recurring.types";

export default function RecurringPage() {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<RecurringExpenseWithCategory | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const { showToast } = useToast();

  const {
    recurring,
    isInitialLoading,
    isProcessing,
    generatedCount,
    createRecurring,
    updateRecurring,
    toggleActive,
    deleteRecurring,
  } = useRecurringViewModel();

  const { categories } = useCategoriesViewModel();
  const { defaultCurrency } = useCurrencyViewModel();
  const { accounts } = useAccountsViewModel();

  const handleCreate = async (data: RecurringExpenseInput) => {
    setActionLoading(true);
    const ok = await createRecurring({ ...data, category_id: data.category_id || null });
    setActionLoading(false);
    if (ok) {
      setIsCreateOpen(false);
      showToast("Recurring transaction added", "success");
    } else {
      showToast("Failed to add recurring transaction", "error");
    }
  };

  const handleEdit = async (data: RecurringExpenseInput) => {
    if (!editTarget) return;
    setActionLoading(true);
    const ok = await updateRecurring({ id: editTarget.id, ...data, category_id: data.category_id || null });
    setActionLoading(false);
    if (ok) {
      setEditTarget(null);
      showToast("Recurring transaction updated", "success");
    } else {
      showToast("Failed to update recurring transaction", "error");
    }
  };

  const handleDelete = async (id: string) => {
    const ok = await deleteRecurring(id);
    if (ok) showToast("Recurring transaction deleted", "success");
    else showToast("Failed to delete recurring transaction", "error");
  };

  const handleToggleActive = async (id: string, isActive: boolean) => {
    const ok = await toggleActive(id, isActive);
    if (ok) showToast(isActive ? "Activated" : "Paused", "success");
    else showToast("Failed to update status", "error");
  };

  const activeCount = recurring.filter((r) => r.is_active).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recurring transactions"
        description="Manage scheduled transactions that are auto-generated."
        actions={
          <Button size="sm" onClick={() => setIsCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            New recurring
          </Button>
        }
      />

      {/* Auto-generated banner */}
      {generatedCount > 0 && (
        <div className="flex animate-rise-in items-center gap-2 rounded-[var(--radius-card)] border border-[color-mix(in_srgb,var(--color-primary)_30%,var(--color-border))] bg-[var(--color-primary-soft)] px-4 py-3 text-sm">
          <Sparkles className="h-4 w-4 shrink-0 text-[var(--color-primary-text)]" />
          <span>
            <strong>{generatedCount}</strong> transaction
            {generatedCount !== 1 ? "s were" : " was"} auto-generated from your recurring
            schedule.
          </span>
        </div>
      )}

      {/* Stats row */}
      {!isInitialLoading && recurring.length > 0 && (
        <div className="num flex flex-wrap items-center gap-3 text-sm text-[var(--color-muted-foreground)]">
          <span>
            {recurring.length} total — {activeCount} active,{" "}
            {recurring.length - activeCount} paused
          </span>
          {isProcessing && (
            <Badge variant="info">
              <RefreshCw className="mr-1 h-3 w-3 animate-spin" />
              Processing…
            </Badge>
          )}
        </div>
      )}

      {/* List */}
      <Card className="overflow-hidden">
        {isInitialLoading ? (
          <div className="divide-y divide-[var(--color-border)] px-4">
            {Array.from({ length: 4 }, (_, i) => (
              <SkeletonRow key={i} />
            ))}
          </div>
        ) : recurring.length === 0 ? (
          <EmptyState
            icon={<RefreshCw className="h-6 w-6" />}
            title="No recurring transactions"
            description="Add a recurring transaction and it will be auto-generated on schedule."
            actionLabel="New recurring"
            onAction={() => setIsCreateOpen(true)}
          />
        ) : (
          <RecurringList
            items={recurring}
            onEdit={(item) => setEditTarget(item)}
            onDelete={handleDelete}
            onToggleActive={handleToggleActive}
          />
        )}
      </Card>

      {/* Create modal */}
      <Modal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="New recurring transaction"
        size="sm"
      >
        <RecurringForm
          categories={categories}
          accounts={accounts}
          defaultCurrency={defaultCurrency}
          isLoading={actionLoading}
          onSubmit={handleCreate}
          onCancel={() => setIsCreateOpen(false)}
        />
      </Modal>

      {/* Edit modal */}
      <Modal
        isOpen={!!editTarget}
        onClose={() => setEditTarget(null)}
        title="Edit recurring expense"
        size="sm"
      >
        {editTarget && (
          <RecurringForm
            recurring={editTarget}
            categories={categories}
            accounts={accounts}
            defaultCurrency={defaultCurrency}
            isLoading={actionLoading}
            onSubmit={handleEdit}
            onCancel={() => setEditTarget(null)}
          />
        )}
      </Modal>
    </div>
  );
}
