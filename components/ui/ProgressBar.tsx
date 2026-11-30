import { cn } from "@/lib/utils";

interface ProgressBarProps {
  /** 0–100; values above 100 are clamped */
  value: number;
  /** Tailwind class for the fill (e.g. a status color) */
  fillClassName?: string;
  /** Inline color for the fill, e.g. a category/goal color */
  color?: string;
  /** Optional marker (0–100), e.g. an alert threshold */
  marker?: number;
  className?: string;
  label?: string;
}

// Animates with transform: scaleX (GPU) instead of width, so updates never trigger layout
export const ProgressBar = ({
  value,
  fillClassName,
  color,
  marker,
  className,
  label,
}: ProgressBarProps) => {
  const pct = Math.max(0, Math.min(value, 100));

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={cn("relative h-2 w-full overflow-hidden rounded-full bg-[var(--color-muted)]", className)}
    >
      <div
        className={cn(
          "absolute inset-0 origin-left rounded-full transition-transform duration-700 ease-out-soft",
          fillClassName ?? "bg-[var(--color-primary)]"
        )}
        style={{ transform: `scaleX(${pct / 100})`, backgroundColor: color }}
      />
      {marker !== undefined && marker > 0 && marker < 100 && (
        <div
          aria-hidden="true"
          className="absolute inset-y-0 w-0.5 bg-[var(--color-foreground)] opacity-25"
          style={{ left: `${marker}%` }}
        />
      )}
    </div>
  );
};
