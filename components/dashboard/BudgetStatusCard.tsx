import { CardBody } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { CategoryIcon } from "@/components/categories/CategoryIcon";
import { BudgetProgress } from "@/components/budgets/BudgetProgress";
import { ROUTES } from "@/constants/routes.constants";
import type { BudgetSummary } from "@/types/budget.types";
import { DashboardSectionCard } from "./DashboardSectionCard";

const STATUS_BADGE: Record<string, "success" | "warning" | "danger"> = {
  ok: "success",
  warning: "warning",
  exceeded: "danger",
};

const MAX_SHOWN = 4;

export const BudgetStatusCard = ({ summaries }: { summaries: BudgetSummary[] }) => (
  <DashboardSectionCard title="Budget Status" href={ROUTES.BUDGETS}>
    <CardBody className="space-y-4">
      {summaries.length === 0 ? (
        <p className="py-4 text-center text-sm text-[var(--color-muted-foreground)]">
          No budgets set for this month.
        </p>
      ) : (
        summaries.slice(0, MAX_SHOWN).map((summary) => (
          <div key={summary.id} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CategoryIcon
                  name={summary.category_icon}
                  className="h-3.5 w-3.5"
                  color={summary.category_color}
                />
                <span className="text-sm text-[var(--color-foreground)]">{summary.category_name}</span>
              </div>
              <Badge variant={STATUS_BADGE[summary.status]} className="num">
                {Math.round(summary.percentage)}%
              </Badge>
            </div>
            <BudgetProgress summary={summary} />
          </div>
        ))
      )}
    </CardBody>
  </DashboardSectionCard>
);
