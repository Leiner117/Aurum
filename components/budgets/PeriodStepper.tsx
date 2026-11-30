"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { cn } from "@/lib/utils";

interface PeriodStepperProps {
  label: string;
  /** Changes whenever the period changes; drives the label transition */
  periodKey: string;
  onPrev: () => void;
  onNext: () => void;
  prevLabel: string;
  nextLabel: string;
  minWidthClass: string;
}

// Prev/next navigator; the label slides in from the direction of travel
export const PeriodStepper = ({
  label,
  periodKey,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
  minWidthClass,
}: PeriodStepperProps) => {
  const direction = useRef<"prev" | "next">("next");

  return (
    <div className="flex items-center gap-1 rounded-[calc(var(--radius-control)+0.25rem)] border border-[var(--color-border)] bg-[var(--color-surface)] p-1 shadow-e1">
      <IconButton
        label={prevLabel}
        onClick={() => {
          direction.current = "prev";
          onPrev();
        }}
      >
        <ChevronLeft className="h-4 w-4" />
      </IconButton>
      <span className={cn("overflow-hidden text-center", minWidthClass)}>
        <span
          key={periodKey}
          className="num block text-sm font-medium text-[var(--color-foreground)]"
          style={{
            animation: `${direction.current === "next" ? "period-in-next" : "period-in-prev"} 260ms var(--ease-out-soft) both`,
          }}
        >
          {label}
        </span>
      </span>
      <IconButton
        label={nextLabel}
        onClick={() => {
          direction.current = "next";
          onNext();
        }}
      >
        <ChevronRight className="h-4 w-4" />
      </IconButton>
    </div>
  );
};
