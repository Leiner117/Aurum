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
    {/* The amount has its own line (no wrapping) so its width never pushes other controls around */}
    <p className="num mt-1 truncate whitespace-nowrap text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
      {isLoadingRates ? (
        "—"
      ) : (
        <AnimatedNumber value={total} format={(n) => formatCurrency(n, currency)} />
      )}
    </p>
    {/* Fixed bottom row: account count on the left, currency switch pinned to the right */}
    <div className="mt-2 flex items-center justify-between gap-3">
      <p className="num min-w-0 truncate text-xs text-[var(--color-muted-foreground)]">
        {isAllSelected
          ? `Across ${totalCount} account${totalCount !== 1 ? "s" : ""}`
          : `${selectedCount} of ${totalCount} account${totalCount !== 1 ? "s" : ""} selected`}
      </p>
      {currencyOptions.length > 1 && (
        <div
          role="radiogroup"
          aria-label="Total currency"
          className="flex shrink-0 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-muted)] p-0.5"
        >
          {currencyOptions.map((code) => (
            <button
              key={code}
              type="button"
              role="radio"
              aria-checked={code === currency}
              onClick={() => onCurrencyChange(code)}
              className={cn(
                "min-w-[3rem] rounded-md px-2.5 py-1 text-center text-xs font-semibold transition-colors duration-200",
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
    </div>
  </div>
);
