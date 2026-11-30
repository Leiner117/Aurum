"use client";

import { cn } from "@/lib/utils";
import { hapticTap } from "@/lib/native/haptics";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  ariaLabel?: string;
}

// Tabs with a sliding indicator (transform only). Options share equal width.
export const SegmentedControl = <T extends string>({
  options,
  value,
  onChange,
  className,
  ariaLabel,
}: SegmentedControlProps<T>) => {
  const index = Math.max(0, options.findIndex((o) => o.value === value));

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "relative grid w-fit rounded-[calc(var(--radius-control)+0.25rem)] border border-[var(--color-border)] bg-[var(--color-muted)] p-1",
        className
      )}
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      <span
        aria-hidden="true"
        className="absolute bottom-1 left-1 top-1 rounded-[var(--radius-control)] bg-[var(--color-surface)] shadow-e1 transition-transform duration-300 ease-out-soft"
        style={{
          width: `calc((100% - 0.5rem) / ${options.length})`,
          transform: `translateX(${index * 100}%)`,
        }}
      />
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => {
              if (active) return;
              hapticTap();
              onChange(opt.value);
            }}
            className={cn(
              "relative z-10 flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[var(--radius-control)] px-4 py-1.5 text-sm font-medium transition-colors duration-200",
              active
                ? "text-[var(--color-primary-text)]"
                : "text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)]"
            )}
          >
            {opt.icon}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
};
