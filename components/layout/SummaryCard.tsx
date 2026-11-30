import { cn } from "@/lib/utils";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";

interface SummaryCardProps {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  className?: string;
  /** When set, the value counts up to this number using `formatValue` */
  numericValue?: number;
  formatValue?: (n: number) => string;
  /** Delay for the staggered entrance, in ms */
  enterDelayMs?: number;
}

const TREND_CLASSES = {
  up: "bg-[var(--color-danger-soft)] text-[var(--color-danger-text)]",
  down: "bg-[var(--color-success-soft)] text-[var(--color-success-text)]",
  neutral: "text-[var(--color-muted-foreground)]",
};

export const SummaryCard = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  className,
  numericValue,
  formatValue,
  enterDelayMs = 0,
}: SummaryCardProps) => {
  const trendClass = TREND_CLASSES[trend ?? "neutral"];

  return (
    <div
      className={cn(
        "animate-rise-in rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-e1",
        "transition-[border-color,box-shadow] duration-200 hover:border-[var(--color-border-strong)]",
        className
      )}
      style={{ animationDelay: `${enterDelayMs}ms` }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--color-muted-foreground)]">
            {title}
          </p>
          <p className="num mt-2 truncate text-2xl font-semibold tracking-tight text-[var(--color-foreground)]">
            {numericValue !== undefined ? (
              <AnimatedNumber value={numericValue} format={formatValue} />
            ) : (
              value
            )}
          </p>
          {subtitle && (
            <p
              className={cn(
                "num mt-1.5 inline-flex max-w-full truncate text-xs",
                trend && trend !== "neutral" && "rounded-full px-2 py-0.5 font-medium",
                trendClass
              )}
            >
              {subtitle}
            </p>
          )}
        </div>
        <div className="shrink-0 rounded-xl bg-[var(--color-primary-soft)] p-2.5 text-[var(--color-primary-text)]">
          {icon}
        </div>
      </div>
    </div>
  );
};
