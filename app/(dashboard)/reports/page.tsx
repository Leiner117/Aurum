"use client";

import { Download } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/Button";
import { ChartCard } from "@/components/reports/ChartCard";
import {
  SpendingByCategoryChart,
  MonthlyTrendChart,
  DailySpendingChart,
} from "@/components/reports/LazyCharts";
import { CHART_HEIGHT } from "@/components/reports/chart.theme";
import { SummaryCard } from "@/components/layout/SummaryCard";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CalendarDays, TrendingDown, TrendingUp, Sigma } from "lucide-react";
import { PeriodSelector } from "@/components/reports/PeriodSelector";
import { CategoryFilter } from "@/components/reports/CategoryFilter";
import { ExpenseListTable } from "@/components/reports/ExpenseListTable";
import { useReportsViewModel } from "@/viewModels/useReportsViewModel";
import { useCurrencyViewModel } from "@/viewModels/useCurrencyViewModel";
import { exportExpensesToCsv } from "@/lib/export";
import { useToast } from "@/providers/ToastProvider";
import type { ExpenseWithCategory } from "@/types/expense.types";
import { formatCurrency } from "@/lib/currency/format";
import { format } from "date-fns";

const ReportsPage = () => {
  const { showToast } = useToast();
  const {
    categorySpending,
    monthlyTrend,
    dailySpending,
    sortedExpenses,
    availableCategories,
    totalThisMonth,
    totalLastMonth,
    totalPeriod,
    isLoading,
    isInitialLoading,
    monthsBack,
    selectedCategoryIds,
    expenseSortBy,
    setMonthsBack,
    setSelectedCategoryIds,
    setExpenseSortBy,
  } = useReportsViewModel();

  const { defaultCurrency } = useCurrencyViewModel();

  const monthLabel = format(new Date(), "MMMM yyyy");
  const diff = totalThisMonth - totalLastMonth;
  const diffSign = diff >= 0 ? "+" : "";
  const money = (n: number) => formatCurrency(n, defaultCurrency);

  const handleExport = async () => {
    const filename = `expenses-${format(new Date(), "yyyy-MM")}.csv`;
    const rows = sortedExpenses.map((r) => ({
      date: r.date,
      description: r.description,
      amount: r.amount,
      currency: r.currency,
      notes: null,
      category: { name: r.category_name },
    })) as unknown as ExpenseWithCategory[];
    try {
      await exportExpensesToCsv(rows, filename);
    } catch {
      showToast("Failed to export CSV", "error");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Visualize your spending patterns."
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <PeriodSelector value={monthsBack} onChange={setMonthsBack} />
            <CategoryFilter
              categories={availableCategories}
              selected={selectedCategoryIds}
              onChange={setSelectedCategoryIds}
            />
            <Button variant="secondary" size="sm" onClick={handleExport}>
              <Download className="h-4 w-4" />
              <span className="hidden sm:inline">Export CSV</span>
              <span className="sm:hidden">CSV</span>
            </Button>
          </div>
        }
      />

      {/* Summary row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title={monthLabel}
          value={formatCurrency(totalThisMonth, defaultCurrency)}
          numericValue={totalThisMonth}
          formatValue={money}
          icon={<CalendarDays className="h-5 w-5" />}
        />
        <SummaryCard
          title="vs last month"
          value={`${diffSign}${formatCurrency(Math.abs(diff), defaultCurrency)}`}
          numericValue={Math.abs(diff)}
          formatValue={(n) => `${diffSign}${money(n)}`}
          icon={diff > 0 ? <TrendingUp className="h-5 w-5" /> : <TrendingDown className="h-5 w-5" />}
          className={diff > 0 ? "[&_.num]:text-[var(--color-danger-text)]" : "[&_.num]:text-[var(--color-success-text)]"}
          enterDelayMs={40}
        />
        <SummaryCard
          title="Period total"
          value={formatCurrency(totalPeriod, defaultCurrency)}
          numericValue={totalPeriod}
          formatValue={money}
          icon={<Sigma className="h-5 w-5" />}
          enterDelayMs={80}
        />
      </div>

      {/* Charts grid */}
      <div className="grid gap-4 lg:grid-cols-2">
        <ChartCard title="Spending by Category" isLoading={isInitialLoading} skeletonHeight={CHART_HEIGHT.pie}>
          <SpendingByCategoryChart data={categorySpending} currency={defaultCurrency} />
        </ChartCard>

        <ChartCard title="Monthly Comparison" isLoading={isInitialLoading}>
          <MonthlyTrendChart data={monthlyTrend} currency={defaultCurrency} />
        </ChartCard>

        <ChartCard title={`Daily Spending — ${monthLabel}`} isLoading={isInitialLoading}>
          <DailySpendingChart data={dailySpending} currency={defaultCurrency} />
        </ChartCard>

        <ChartCard title="Top Categories" isLoading={isInitialLoading}>
          <ul className="space-y-3">
            {categorySpending.slice(0, 6).map((cat) => {
              const maxTotal = categorySpending[0]?.total ?? 1;
              const pct = Math.round((cat.total / maxTotal) * 100);
              return (
                <li key={cat.category_id ?? "none"} className="space-y-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[var(--color-foreground)]">{cat.category_name}</span>
                    <span className="num font-medium">{formatCurrency(cat.total, defaultCurrency)}</span>
                  </div>
                  <ProgressBar value={pct} color={cat.category_color} className="h-1.5" label={cat.category_name} />
                </li>
              );
            })}
            {!isLoading && !categorySpending.length && (
              <p className="py-4 text-center text-sm text-[var(--color-muted-foreground)]">
                No data yet.
              </p>
            )}
          </ul>
        </ChartCard>
      </div>

      {/* Expense list */}
      <ChartCard title="All Expenses" isLoading={isInitialLoading}>
        <ExpenseListTable
          expenses={sortedExpenses}
          currency={defaultCurrency}
          sortBy={expenseSortBy}
          onSortChange={setExpenseSortBy}
        />
      </ChartCard>
    </div>
  );
};

export default ReportsPage;
