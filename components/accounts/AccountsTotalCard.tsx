"use client";

import { formatCurrency } from "@/lib/currency/format";

interface AccountsTotalCardProps {
  total: number;
  currency: string;
  currencyOptions: string[];
  onCurrencyChange: (currency: string) => void;
  isLoadingRates: boolean;
  selectedCount: number;
  totalCount: number;
  isAllSelected: boolean;
  onSelectAll: () => void;
  onClearSelection: () => void;
}

export const AccountsTotalCard = ({
  total,
  currency,
  currencyOptions,
  onCurrencyChange,
  isLoadingRates,
  selectedCount,
  totalCount,
  isAllSelected,
  onSelectAll,
  onClearSelection,
}: AccountsTotalCardProps) => (
  <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-primary)]/10 px-5 py-4">
    <div className="flex items-start justify-between gap-3">
      <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-muted-foreground)]">
        {isAllSelected ? "Total balance" : "Selected balance"}
      </p>
      <button
        type="button"
        onClick={isAllSelected ? onClearSelection : onSelectAll}
        className="text-xs font-medium text-[var(--color-primary)] hover:underline"
      >
        {isAllSelected ? "Clear selection" : "Select all"}
      </button>
    </div>
    <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
      <p className="text-2xl font-bold text-[var(--color-foreground)]">
        {isLoadingRates ? "—" : formatCurrency(total, currency)}
      </p>
      {currencyOptions.length > 1 && (
        <div
          role="radiogroup"
          aria-label="Total currency"
          className="flex rounded-lg border border-[var(--color-border)] p-0.5"
        >
          {currencyOptions.map((code) => (
            <button
              key={code}
              type="button"
              role="radio"
              aria-checked={code === currency}
              onClick={() => onCurrencyChange(code)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                code === currency
                  ? "bg-[var(--color-primary)] text-[var(--color-primary-foreground)]"
                  : "text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]"
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      )}
    </div>
    <p className="mt-0.5 text-xs text-[var(--color-muted-foreground)]">
      {isAllSelected
        ? `Across ${totalCount} account${totalCount !== 1 ? "s" : ""}`
        : `${selectedCount} of ${totalCount} account${totalCount !== 1 ? "s" : ""} selected`}
    </p>
  </div>
);
