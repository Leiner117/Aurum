"use client";

import { formatCurrency } from "@/lib/currency/format";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";
import { cn } from "@/lib/utils";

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
  <div className="relative animate-rise-in overflow-hidden rounded-[var(--radius-card)] border border-[color-mix(in_srgb,var(--color-primary)_30%,var(--color-border))] bg-[var(--color-surface)] px-5 py-4 shadow-e2">
    {/* Soft gold glow — the Aurum signature */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[var(--color-primary)] opacity-[0.12] blur-3xl"
    />
    <div className="relative">
    <div className="flex items-start justify-between gap-3">
      <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-muted-foreground)]">
        {isAllSelected ? "Total balance" : "Selected balance"}
      </p>
      <button
        type="button"
        onClick={isAllSelected ? onClearSelection : onSelectAll}
        className="text-xs font-medium text-[var(--color-primary-text)] hover:underline"
      >
        {isAllSelected ? "Clear selection" : "Select all"}
      </button>
    </div>
    <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
      <p className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
        {isLoadingRates ? (
          "—"
        ) : (
          <AnimatedNumber value={total} format={(n) => formatCurrency(n, currency)} />
        )}
      </p>
      {currencyOptions.length > 1 && (
        <div
          role="radiogroup"
          aria-label="Total currency"
          className="flex rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-muted)] p-0.5"
        >
          {currencyOptions.map((code) => (
            <button
              key={code}
              type="button"
              role="radio"
              aria-checked={code === currency}
              onClick={() => onCurrencyChange(code)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-semibold transition-colors duration-200",
                code === currency
                  ? "bg-[var(--color-primary)] text-[var(--color-primary-foreground)] shadow-e1"
                  : "text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]"
              )}
            >
              {code}
            </button>
          ))}
        </div>
      )}
    </div>
    <p className="num mt-0.5 text-xs text-[var(--color-muted-foreground)]">
      {isAllSelected
        ? `Across ${totalCount} account${totalCount !== 1 ? "s" : ""}`
        : `${selectedCount} of ${totalCount} account${totalCount !== 1 ? "s" : ""} selected`}
    </p>
    </div>
  </div>
);
