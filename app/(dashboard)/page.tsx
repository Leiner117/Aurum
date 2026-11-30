"use client";

import { Plus, Receipt, TrendingUp, TrendingDown, Target } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { SummaryCard } from "@/components/layout/SummaryCard";
import { ChartCard } from "@/components/reports/ChartCard";
import { SpendingByCategoryChart, MonthlyTrendChart } from "@/components/reports/LazyCharts";
import { CHART_HEIGHT } from "@/components/reports/chart.theme";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ExpenseForm } from "@/components/expenses/ExpenseForm";
import { ExchangeRateCard } from "@/components/dashboard/ExchangeRateCard";
import { RecentExpensesCard } from "@/components/dashboard/RecentExpensesCard";
import { BudgetStatusCard } from "@/components/dashboard/BudgetStatusCard";
import { useReportsViewModel } from "@/viewModels/useReportsViewModel";
import { useBudgetsViewModel } from "@/viewModels/useBudgetsViewModel";
import { useExpensesViewModel } from "@/viewModels/useExpensesViewModel";
import { useCategoriesViewModel } from "@/viewModels/useCategoriesViewModel";
import { useCurrencyViewModel } from "@/viewModels/useCurrencyViewModel";
import { useAccountsViewModel } from "@/viewModels/useAccountsViewModel";
import { useToast } from "@/providers/ToastProvider";
import { formatCurrency } from "@/lib/currency/format";
import { format } from "date-fns";
import { useState } from "react";
import type { ExpenseInput } from "@/lib/validators";

const DashboardPage = () => {
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickAddLoading, setQuickAddLoading] = useState(false);
  const { showToast } = useToast();

  const { defaultCurrency, buyRate, sellRate, rateUpdatedAt, isLoadingRates } = useCurrencyViewModel();
  const { categorySpendingThisMonth, monthlyTrend, totalThisMonth, totalLastMonth, totalThisMonthCount, isInitialLoading: reportsLoading } =
    useReportsViewModel();
  const { summaries } = useBudgetsViewModel();
  const { expenses, isInitialLoading: expensesLoading, createExpense } = useExpensesViewModel();
  const { categories } = useCategoriesViewModel();
  const { accounts } = useAccountsViewModel();

  const recentExpenses = expenses.filter((e) => e.type === "expense").slice(0, 5);
  const diff = totalThisMonth - totalLastMonth;
  const diffSign = diff >= 0 ? "+" : "";
  const trend = diff > 0 ? "up" : diff < 0 ? "down" : "neutral";
  const exceededBudgets = summaries.filter((s) => s.status !== "ok").length;
  const money = (n: number) => formatCurrency(n, defaultCurrency);
  const count = (n: number) => String(Math.round(n));

  const handleQuickAdd = async (data: ExpenseInput) => {
    setQuickAddLoading(true);
    const ok = await createExpense(data);
    setQuickAddLoading(false);
    if (ok) {
      setIsQuickAddOpen(false);
      showToast(data.type === "income" ? "Income added" : "Expense added", "success");
    } else {
      showToast("Failed to add transaction", "error");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description={`${format(new Date(), "MMMM yyyy")} overview`}
        actions={
          <Button size="sm" onClick={() => setIsQuickAddOpen(true)}>
            <Plus className="h-4 w-4" />
            Add Transaction
          </Button>
        }
      />

      {/* Summary cards — swipeable row on phones, grid on larger screens */}
      <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 [&>*]:w-[78%] [&>*]:shrink-0 [&>*]:snap-start sm:[&>*]:w-auto">
        <SummaryCard
          title="This Month"
          value={formatCurrency(totalThisMonth, defaultCurrency)}
          numericValue={totalThisMonth}
          formatValue={money}
          subtitle={`${diffSign}${formatCurrency(Math.abs(diff), defaultCurrency)} vs last month`}
          icon={<TrendingUp className="h-5 w-5" />}
          trend={trend}
        />
        <SummaryCard
          title="Last Month"
          value={formatCurrency(totalLastMonth, defaultCurrency)}
          numericValue={totalLastMonth}
          formatValue={money}
          icon={<TrendingDown className="h-5 w-5" />}
          enterDelayMs={40}
        />
        <SummaryCard
          title="Total Expenses"
          value={String(totalThisMonthCount)}
          numericValue={totalThisMonthCount}
          formatValue={count}
          subtitle="this month"
          icon={<Receipt className="h-5 w-5" />}
          enterDelayMs={80}
        />
        <SummaryCard
          title="Budget Alerts"
          value={String(exceededBudgets)}
          numericValue={exceededBudgets}
          formatValue={count}
          subtitle={exceededBudgets > 0 ? "need attention" : "all on track"}
          icon={<Target className="h-5 w-5" />}
          trend={exceededBudgets > 0 ? "up" : "neutral"}
          enterDelayMs={120}
        />
      </div>

      {/* Exchange rate strip */}
      <ExchangeRateCard
        buyRate={buyRate}
        sellRate={sellRate}
        rateUpdatedAt={rateUpdatedAt}
        isLoading={isLoadingRates}
      />

      {/* Charts + recent */}
      <div className="grid gap-4 lg:grid-cols-3 items-stretch">
        {/* Spending by category */}
        <div className="lg:col-span-1 flex flex-col">
          <ChartCard
            title="Spending by Category"
            isLoading={reportsLoading}
            skeletonHeight={CHART_HEIGHT.pie}
            className="flex-1"
          >
            <SpendingByCategoryChart data={categorySpendingThisMonth} currency={defaultCurrency} />
          </ChartCard>
        </div>

        {/* Monthly trend */}
        <div className="lg:col-span-2 flex flex-col">
          <ChartCard title="Monthly Trend" isLoading={reportsLoading} className="flex-1">
            <MonthlyTrendChart data={monthlyTrend} currency={defaultCurrency} />
          </ChartCard>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <RecentExpensesCard expenses={recentExpenses} isInitialLoading={expensesLoading} />
        <BudgetStatusCard summaries={summaries} />
      </div>

      {/* Quick add modal */}
      <Modal
        isOpen={isQuickAddOpen}
        onClose={() => setIsQuickAddOpen(false)}
        title="Quick Add"
        size="lg"
      >
        <ExpenseForm
          categories={categories}
          accounts={accounts}
          defaultCurrency={defaultCurrency}
          isLoading={quickAddLoading}
          onSubmit={handleQuickAdd}
          onCancel={() => setIsQuickAddOpen(false)}
        />
      </Modal>
    </div>
  );
};

export default DashboardPage;
