"use client";

import { Pencil, Trash2, Landmark, CreditCard, PiggyBank, Wallet } from "lucide-react";
import { formatCurrency } from "@/lib/currency/format";
import { cn } from "@/lib/utils";
import { Checkbox } from "@/components/ui/Checkbox";
import { IconButton } from "@/components/ui/IconButton";
import type { Account } from "@/types/account.types";

interface AccountCardProps {
  account: Account;
  onEdit: (account: Account) => void;
  onDelete: (id: string) => void;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
}

const ACCOUNT_TYPE_ICONS: Record<string, React.ReactNode> = {
  checking: <Landmark className="h-5 w-5" />,
  savings: <PiggyBank className="h-5 w-5" />,
  cash: <Wallet className="h-5 w-5" />,
  credit: <CreditCard className="h-5 w-5" />,
};

const ACCOUNT_TYPE_LABELS: Record<string, string> = {
  checking: "Checking",
  savings: "Savings",
  cash: "Cash",
  credit: "Credit",
};

export const AccountCard = ({
  account,
  onEdit,
  onDelete,
  isSelected,
  onToggleSelect,
}: AccountCardProps) => {
  const isNegative = account.balance < 0;

  return (
    <div
      className={cn(
        "flex items-center gap-3 px-4 py-3 transition-[opacity,background-color] duration-200 hover:bg-[var(--color-surface-hover)]",
        !isSelected && "opacity-60"
      )}
    >
      {/* Include in total */}
      <Checkbox
        checked={isSelected}
        onChange={() => onToggleSelect(account.id)}
        aria-label={`Include ${account.name} in total`}
      />

      {/* Icon */}
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white shadow-e1 ring-2 ring-[var(--color-surface)]"
        style={{ backgroundColor: account.color }}
      >
        {ACCOUNT_TYPE_ICONS[account.type] ?? <Wallet className="h-5 w-5" />}
      </div>

      {/* Name + type — takes all remaining space */}
      <div className="flex-1 min-w-0">
        <p className="truncate text-sm font-medium text-[var(--color-foreground)]">{account.name}</p>
        <p className="text-xs text-[var(--color-muted-foreground)]">{ACCOUNT_TYPE_LABELS[account.type]}</p>
      </div>

      {/* Balance + actions: stacked on mobile, inline on sm+ */}
      <div className="flex shrink-0 flex-col items-end gap-1 sm:flex-row sm:items-center sm:gap-3">
        <div className="text-right">
          <p
            className={cn(
              "num text-sm font-semibold",
              isNegative ? "text-[var(--color-danger-text)]" : "text-[var(--color-foreground)]"
            )}
          >
            {formatCurrency(account.balance, account.currency)}
          </p>
          <p className="text-xs text-[var(--color-muted-foreground)]">{account.currency}</p>
        </div>
        <div className="flex items-center gap-0.5">
          <IconButton label="Edit account" onClick={() => onEdit(account)}>
            <Pencil className="h-4 w-4" />
          </IconButton>
          <IconButton label="Delete account" variant="danger" onClick={() => onDelete(account.id)}>
            <Trash2 className="h-4 w-4" />
          </IconButton>
        </div>
      </div>
    </div>
  );
};
