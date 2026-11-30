import { CardBody } from "@/components/ui/Card";
import { SkeletonRow } from "@/components/ui/Skeleton";
import { TransactionListItem } from "@/components/expenses/TransactionListItem";
import { formatCurrency } from "@/lib/currency/format";
import { formatDate } from "@/lib/utils";
import { ROUTES } from "@/constants/routes.constants";
import { STAGGER_STEP_MS } from "@/constants/motion.constants";
import type { ExpenseWithCategory } from "@/types/expense.types";
import { DashboardSectionCard } from "./DashboardSectionCard";

interface RecentExpensesCardProps {
  expenses: ExpenseWithCategory[];
  isInitialLoading: boolean;
}

export const RecentExpensesCard = ({ expenses, isInitialLoading }: RecentExpensesCardProps) => (
  <DashboardSectionCard title="Recent Expenses" href={ROUTES.EXPENSES}>
    <CardBody className="p-0">
      {isInitialLoading ? (
        <div className="divide-y divide-[var(--color-border)] px-5">
          {Array.from({ length: 4 }, (_, i) => (
            <SkeletonRow key={i} />
          ))}
        </div>
      ) : expenses.length === 0 ? (
        <p className="px-5 py-8 text-center text-sm text-[var(--color-muted-foreground)]">
          No expenses yet.
        </p>
      ) : (
        <ul className="divide-y divide-[var(--color-border)]">
          {expenses.map((exp, index) => (
            <li
              key={exp.id}
              className="animate-rise-in px-5 py-3 transition-colors duration-150 hover:bg-[var(--color-surface-hover)]"
              style={{ animationDelay: `${index * STAGGER_STEP_MS}ms` }}
            >
              <TransactionListItem
                description={exp.description}
                meta={formatDate(exp.date)}
                amount={formatCurrency(exp.amount, exp.currency)}
                categoryIcon={exp.category?.icon}
                categoryColor={exp.category?.color}
              />
            </li>
          ))}
        </ul>
      )}
    </CardBody>
  </DashboardSectionCard>
);
