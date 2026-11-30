"use client";

import { ArrowLeftRight } from "lucide-react";
import { format, parseISO } from "date-fns";

interface ExchangeRateCardProps {
  buyRate: number | null;
  sellRate: number | null;
  rateUpdatedAt: string | null;
  isLoading: boolean;
}

const formatColones = (rate: number) =>
  new Intl.NumberFormat("es-CR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(rate);

export const ExchangeRateCard = ({
  buyRate,
  sellRate,
  rateUpdatedAt,
  isLoading,
}: ExchangeRateCardProps) => {
  const updatedLabel = rateUpdatedAt
    ? format(parseISO(rateUpdatedAt), "dd MMM yyyy")
    : null;

  return (
    <div className="flex animate-rise-in items-center gap-4 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-3 shadow-e1 [animation-delay:160ms]">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)]">
        <ArrowLeftRight className="h-4 w-4 text-[var(--color-primary-text)]" />
      </div>

      <div className="flex flex-1 flex-wrap items-center gap-x-6 gap-y-1">
        <p className="text-xs font-medium text-[var(--color-muted-foreground)] uppercase tracking-wide">
          USD / CRC
        </p>

        {isLoading || buyRate === null ? (
          <div className="flex gap-4">
            <div className="shimmer h-4 w-28 rounded" />
            <div className="shimmer h-4 w-28 rounded" />
          </div>
        ) : (
          <div className="num flex animate-fade-in flex-wrap gap-x-6 gap-y-1">
            <span className="text-sm text-[var(--color-foreground)]">
              <span className="text-[var(--color-muted-foreground)]">Compra</span>{" "}
              <span className="font-semibold">₡{formatColones(buyRate)}</span>
            </span>
            {sellRate !== null && (
              <span className="text-sm text-[var(--color-foreground)]">
                <span className="text-[var(--color-muted-foreground)]">Venta</span>{" "}
                <span className="font-semibold">₡{formatColones(sellRate)}</span>
              </span>
            )}
          </div>
        )}
      </div>

      {updatedLabel && (
        <p className="num hidden shrink-0 text-xs text-[var(--color-muted-foreground)] sm:block">
          {updatedLabel}
        </p>
      )}
    </div>
  );
};
