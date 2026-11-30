"use client";

import { Suspense, useCallback, useMemo, useState } from "react";
import { Plus, Receipt, TrendingUp } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { DataTable } from "@/components/ui/DataTable";
import { SegmentedControl, type SegmentedOption } from "@/components/ui/SegmentedControl";
import { ExpenseFiltersBar } from "@/components/expenses/ExpenseFilters";
import { ExpenseForm } from "@/components/expenses/ExpenseForm";
import { ExpenseActionModals } from "@/components/expenses/ExpenseActionModals";
import { NewTransactionParam } from "@/components/expenses/NewTransactionParam";
import { TransactionMobileList } from "@/components/expenses/TransactionMobileList";
import { buildExpenseColumns } from "@/components/expenses/expenseColumns";
import { useExpensesViewModel } from "@/viewModels/useExpensesViewModel";
import { useCategoriesViewModel } from "@/viewModels/useCategoriesViewModel";
import { useAccountsViewModel } from "@/viewModels/useAccountsViewModel";
import { useCurrencyViewModel } from "@/viewModels/useCurrencyViewModel";
import { useToast } from "@/providers/ToastProvider";
import { useMediaQuery } from "@/lib/ui/use-media-query";
import { MQ_DESKTOP } from "@/constants/motion.constants";
import { EXPENSES_PAGE_SIZE } from "@/constants/expenses.constants";
import type { ExpenseWithCategory, UpdateExpenseInput, TransactionType } from "@/types/expense.types";
import type { ExpenseInput } from "@/lib/validators";

const TABS: SegmentedOption<TransactionType>[] = [
  { label: "Expenses", value: "expense", icon: <Receipt className="h-3.5 w-3.5" /> },
  { label: "Income", value: "income", icon: <TrendingUp className="h-3.5 w-3.5" /> },
];

export default function ExpensesPage() {
  const [activeType, setActiveType] = useState<TransactionType>("expense");
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [editing, setEditing] = useState<ExpenseWithCategory | null>(null);
  const [deleting, setDeleting] = useState<ExpenseWithCategory | null>(null);
  const { showToast } = useToast();
  const isDesktop = useMediaQuery(MQ_DESKTOP);

  const {
    expenses, totalCount, currentPage, totalPages, isLoading, isInitialLoading, isRefreshing,
    filters, setFilters, setPage, createExpense, updateExpense, deleteExpense,
  } = useExpensesViewModel();

  const { categories } = useCategoriesViewModel();
  const { accounts } = useAccountsViewModel();
  const { defaultCurrency } = useCurrencyViewModel();

  const handleTabChange = (tab: TransactionType) => {
    setActiveType(tab);
    setFilters({ ...filters, type: tab });
  };

  // App shortcut / deep link: /expenses?new=expense|income
  const openCreateFor = useCallback((type: TransactionType) => {
    setActiveType(type);
    setFilters({ ...filters, type });
    setIsCreateOpen(true);
  }, [filters, setFilters]);

  const handleCreate = async (data: ExpenseInput) => {
    setCreateLoading(true);
    const ok = await createExpense({ ...data, type: activeType });
    setCreateLoading(false);
    if (ok) {
      setIsCreateOpen(false);
      showToast(activeType === "income" ? "Income added" : "Expense added", "success");
    } else {
      showToast(activeType === "income" ? "Failed to add income" : "Failed to add expense", "error");
    }
  };

  const handleUpdate = async (data: UpdateExpenseInput) => {
    const ok = await updateExpense(data);
    if (ok) showToast("Updated", "success");
    else showToast("Failed to update", "error");
    return ok;
  };

  const handleDelete = async (id: string) => {
    const ok = await deleteExpense(id);
    if (ok) showToast("Deleted", "success");
    else showToast("Failed to delete", "error");
    return ok;
  };

  const columns = useMemo(() => buildExpenseColumns({ onEdit: setEditing, onDelete: setDeleting }), []);

  const isIncome = activeType === "income";
  const hasFilters = Object.keys(filters).filter((k) => k !== "type").length > 0;
  const emptyLabel = isIncome ? "Add income" : "Add expense";

  const emptyState = (
    <EmptyState
      icon={isIncome ? <TrendingUp className="h-6 w-6" /> : <Receipt className="h-6 w-6" />}
      title={isIncome ? "No income found" : "No expenses found"}
      description={
        hasFilters
          ? "Try adjusting your filters."
          : `${isIncome ? "Add your first income entry" : "Add your first expense"}${isDesktop ? " to get started." : "."}`
      }
      actionLabel={!hasFilters ? emptyLabel : undefined}
      onAction={!hasFilters ? () => setIsCreateOpen(true) : undefined}
    />
  );

  return (
    <div className="space-y-6">
      <Suspense fallback={null}>
        <NewTransactionParam onOpen={openCreateFor} />
      </Suspense>
      <PageHeader
        title="Transactions"
        description={`${totalCount} ${isIncome ? "income" : "expense"}${totalCount !== 1 ? "s" : ""} total`}
        actions={
          <Button size="sm" onClick={() => setIsCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            {emptyLabel}
          </Button>
        }
      />

      <SegmentedControl options={TABS} value={activeType} onChange={handleTabChange} ariaLabel="Transaction type" />

      <ExpenseFiltersBar
        filters={filters}
        categories={categories.filter((c) => c.type === activeType)}
        onChange={(f) => setFilters({ ...f, type: activeType })}
      />

      {/* Render only the layout for the current screen size */}
      {isDesktop ? (
        <DataTable
          columns={columns}
          data={expenses}
          keyExtractor={(row) => row.id}
          isLoading={isLoading}
          currentPage={currentPage}
          totalPages={totalPages}
          totalCount={totalCount}
          pageSize={EXPENSES_PAGE_SIZE}
          onPageChange={setPage}
          emptyState={emptyState}
        />
      ) : (
        <TransactionMobileList
          expenses={expenses}
          isInitialLoading={isInitialLoading}
          isRefreshing={isRefreshing}
          emptyState={emptyState}
          currentPage={currentPage}
          totalPages={totalPages}
          totalCount={totalCount}
          pageSize={EXPENSES_PAGE_SIZE}
          onPageChange={setPage}
          onEdit={setEditing}
          onDelete={setDeleting}
        />
      )}

      <ExpenseActionModals
        editing={editing}
        deleting={deleting}
        onCloseEdit={() => setEditing(null)}
        onCloseDelete={() => setDeleting(null)}
        categories={categories}
        accounts={accounts}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />

      <Modal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} title={emptyLabel} size="lg">
        <ExpenseForm
          categories={categories}
          accounts={accounts}
          type={activeType}
          defaultCurrency={defaultCurrency}
          hideTypeToggle
          isLoading={createLoading}
          onSubmit={handleCreate}
          onCancel={() => setIsCreateOpen(false)}
        />
      </Modal>
    </div>
  );
}
