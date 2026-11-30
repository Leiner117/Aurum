"use client";

import { useState } from "react";
import { Plus, Target } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { EmptyState } from "@/components/ui/EmptyState";
import { SkeletonCard } from "@/components/ui/Skeleton";
import { SegmentedControl, type SegmentedOption } from "@/components/ui/SegmentedControl";
import { cn } from "@/lib/utils";
import { STAGGER_MAX_ITEMS, STAGGER_STEP_MS } from "@/constants/motion.constants";
import type { BudgetPeriodType } from "@/types/budget.types";
import { BudgetCard } from "@/components/budgets/BudgetCard";
import { BudgetForm } from "@/components/budgets/BudgetForm";
import { MonthSelector } from "@/components/budgets/MonthSelector";
import { WeekSelector } from "@/components/budgets/WeekSelector";
import { BudgetOverviewCard } from "@/components/budgets/BudgetOverviewCard";
import { BudgetComplianceGrid } from "@/components/budgets/BudgetComplianceGrid";
import { MonthlyIncomeModal } from "@/components/budgets/MonthlyIncomeModal";
import { useBudgetsViewModel } from "@/viewModels/useBudgetsViewModel";
import { useBudgetAlertsViewModel } from "@/viewModels/useBudgetAlertsViewModel";
import { useCategoriesViewModel } from "@/viewModels/useCategoriesViewModel";
import { useToast } from "@/providers/ToastProvider";
import type { BudgetInput, MonthlyIncomeInput } from "@/lib/validators";

const PERIOD_OPTIONS: SegmentedOption<BudgetPeriodType>[] = [
  { value: "monthly", label: "Monthly" },
  { value: "weekly", label: "Weekly" },
];

const BudgetsPage = () => {
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isIncomeOpen, setIsIncomeOpen] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const { showToast } = useToast();

  const {
    summaries,
    isInitialLoading,
    isRefreshing,
    selectedMonth,
    selectedYear,
    selectedPeriodType,
    selectedWeek,
    setMonth,
    setWeek,
    setPeriodType,
    createBudget,
    updateBudget,
    deleteBudget,
    overview,
    compliance,
    isComplianceLoading,
    monthlyIncome,
    monthlyIncomeCurrency,
    isIncomeLoading,
    setMonthlyIncome,
    defaultCurrency,
  } = useBudgetsViewModel();

  const { categories } = useCategoriesViewModel();

  useBudgetAlertsViewModel(summaries);

  const handleCreate = async (data: BudgetInput) => {
    setCreateLoading(true);
    const ok = await createBudget({
      ...data,
      month: data.period_type === "monthly" ? (data.month ?? null) : null,
      week_number: data.period_type === "weekly" ? (data.week_number ?? null) : null,
    });
    setCreateLoading(false);
    if (ok) {
      setIsCreateOpen(false);
      showToast("Budget created", "success");
    } else {
      showToast("Failed to create budget", "error");
    }
  };

  const handleSetIncome = async (data: MonthlyIncomeInput) => {
    const ok = await setMonthlyIncome(data.monthly_income, data.currency);
    if (ok) {
      setIsIncomeOpen(false);
      showToast("Monthly income updated", "success");
    } else {
      showToast("Failed to update income", "error");
    }
  };

  const emptyLabel =
    selectedPeriodType === "weekly"
      ? `No budgets for week ${selectedWeek}`
      : "No budgets for this month";

  return (
    <div className="space-y-6">
      <PageHeader
        title="Budgets"
        description="Set spending limits by category."
        actions={
          <Button size="sm" onClick={() => setIsCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            New budget
          </Button>
        }
      />

      {/* Period type toggle + navigator */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {/* Period toggle */}
          <SegmentedControl
            options={PERIOD_OPTIONS}
            value={selectedPeriodType}
            onChange={setPeriodType}
            ariaLabel="Budget period"
          />

          {/* Time navigator */}
          {selectedPeriodType === "monthly" ? (
            <MonthSelector month={selectedMonth} year={selectedYear} onChange={setMonth} />
          ) : (
            <WeekSelector week={selectedWeek} year={selectedYear} onChange={setWeek} />
          )}
        </div>

        <p className="num text-sm text-[var(--color-muted-foreground)]">
          {summaries.length} budget{summaries.length !== 1 ? "s" : ""}
        </p>
      </div>

      {/* Monthly-only sections */}
      {selectedPeriodType === "monthly" && (
        <>
          <BudgetOverviewCard
            overview={overview}
            onEditIncome={() => setIsIncomeOpen(true)}
            isLoading={isIncomeLoading}
          />
          <BudgetComplianceGrid
            compliance={compliance ?? []}
            year={selectedYear}
            currency={overview.currency}
            isLoading={isComplianceLoading}
          />
        </>
      )}

      {/* Budget cards grid */}
      {isInitialLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : summaries.length === 0 ? (
        <EmptyState
          icon={<Target className="h-6 w-6" />}
          title={emptyLabel}
          description="Create a budget to track spending limits by category."
          actionLabel="New budget"
          onAction={() => setIsCreateOpen(true)}
        />
      ) : (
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
            <BudgetCard
              summary={summary}
              categories={categories}
              onUpdate={async (data) => {
                const ok = await updateBudget(data);
                if (ok) showToast("Budget updated", "success");
                else showToast("Failed to update budget", "error");
                return ok;
              }}
              onDelete={async (id) => {
                const ok = await deleteBudget(id);
                if (ok) showToast("Budget deleted", "success");
                else showToast("Failed to delete budget", "error");
                return ok;
              }}
            />
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="New budget"
        size="sm"
      >
        <BudgetForm
          categories={categories}
          defaultMonth={selectedMonth}
          defaultYear={selectedYear}
          defaultWeek={selectedWeek}
          defaultPeriodType={selectedPeriodType}
          defaultCurrency={defaultCurrency}
          isLoading={createLoading}
          onSubmit={handleCreate}
          onCancel={() => setIsCreateOpen(false)}
        />
      </Modal>

      <MonthlyIncomeModal
        isOpen={isIncomeOpen}
        currentIncome={monthlyIncome}
        currentCurrency={monthlyIncomeCurrency}
        isLoading={isIncomeLoading}
        onSubmit={handleSetIncome}
        onClose={() => setIsIncomeOpen(false)}
      />
    </div>
  );
};

export default BudgetsPage;
