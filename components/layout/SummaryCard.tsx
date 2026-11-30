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
        "@container animate-rise-in rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-e1",
        "transition-[border-color,box-shadow] duration-200 hover:border-[var(--color-border-strong)]",
        className
      )}
      style={{ animationDelay: `${enterDelayMs}ms` }}
    >
      {/* Title + icon on one row; the value gets the full card width on a single line,
          so counting up or loading data never changes the card's height */}
      <div className="flex items-center justify-between gap-3">
        <p className="min-w-0 truncate text-[11px] font-medium uppercase tracking-wider text-[var(--color-muted-foreground)]">
          {title}
        </p>
        <div className="shrink-0 rounded-xl bg-[var(--color-primary-soft)] p-2 text-[var(--color-primary-text)]">
          {icon}
        </div>
      </div>
      <p className="num mt-1 truncate whitespace-nowrap text-xl font-semibold tracking-tight text-[var(--color-foreground)] @[13rem]:text-2xl">
        {numericValue !== undefined ? (
          <AnimatedNumber value={numericValue} format={formatValue} />
        ) : (
          value
        )}
      </p>
      {subtitle && (
        <p
          title={subtitle}
          className={cn(
            // Same box in every state so the card never changes height when data arrives
            "num mt-1.5 block w-fit max-w-full truncate rounded-full py-0.5 text-xs transition-colors duration-300",
            trend && trend !== "neutral" ? "px-2 font-medium" : "px-0",
            trendClass
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
