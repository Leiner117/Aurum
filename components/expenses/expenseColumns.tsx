import { CategoryIcon } from "@/components/categories/CategoryIcon";
import { Badge } from "@/components/ui/Badge";
import type { Column } from "@/components/ui/DataTable";
import { formatCurrency } from "@/lib/currency/format";
import { cn, formatDate } from "@/lib/utils";
import type { ExpenseWithCategory } from "@/types/expense.types";
import { ExpenseRowActions } from "./ExpenseRowActions";

interface ExpenseColumnHandlers {
  onEdit: (expense: ExpenseWithCategory) => void;
  onDelete: (expense: ExpenseWithCategory) => void;
}

// Desktop table columns for the Transactions page (memoize the result in the caller)
export const buildExpenseColumns = ({ onEdit, onDelete }: ExpenseColumnHandlers): Column<ExpenseWithCategory>[] => [
  {
    key: "description",
    header: "Description",
    cell: (row) => (
      <div>
        <p className="font-medium text-[var(--color-foreground)]">{row.description}</p>
        {row.notes && (
          <p className="max-w-xs truncate text-xs text-[var(--color-muted-foreground)]">{row.notes}</p>
        )}
      </div>
    ),
  },
  {
    key: "category",
    header: "Category",
    cell: (row) =>
      row.category ? (
        <div className="flex items-center gap-2">
          <div
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
            style={{ backgroundColor: row.category.color + "22" }}
          >
            <CategoryIcon name={row.category.icon} className="h-3.5 w-3.5" color={row.category.color} />
          </div>
          <span className="hidden text-sm sm:inline">{row.category.name}</span>
        </div>
      ) : (
        <span className="text-[var(--color-muted-foreground)]">—</span>
      ),
  },
  {
    key: "date",
    header: "Date",
    className: "hidden sm:table-cell",
    cell: (row) => (
      <span className="num text-sm text-[var(--color-muted-foreground)]">{formatDate(row.date)}</span>
    ),
  },
  {
    key: "amount",
    header: "Amount",
    className: "text-right",
    cell: (row) => (
      <div className="text-right">
        <span
          className={cn(
            "num font-semibold",
            row.type === "income" ? "text-[var(--color-success-text)]" : "text-[var(--color-foreground)]"
          )}
        >
          {row.type === "income" ? "+" : ""}
          {formatCurrency(row.amount, row.currency)}
        </span>
        {row.is_recurring && (
          <Badge variant="info" className="ml-2 text-xs">
            Recurring
          </Badge>
        )}
      </div>
    ),
  },
  {
    key: "actions",
    header: "",
    className: "w-24",
    cell: (row) => <ExpenseRowActions expense={row} onEdit={onEdit} onDelete={onDelete} />,
  },
];
