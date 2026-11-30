"use client";

import { cn } from "@/lib/utils";
import { useCountUp } from "@/lib/ui/use-count-up";

interface AnimatedNumberProps {
  value: number;
  /** Formats the in-between values, e.g. (n) => formatCurrency(n, "CRC") */
  format?: (n: number) => string;
  className?: string;
}

const defaultFormat = (n: number) => String(Math.round(n));

// Counts from the previous value to the new one; instant with reduced motion
export const AnimatedNumber = ({ value, format = defaultFormat, className }: AnimatedNumberProps) => {
  const display = useCountUp(value);
  return (
    <span className={cn("num", className)} aria-label={format(value)}>
      <span aria-hidden="true">{format(display)}</span>
    </span>
  );
};
