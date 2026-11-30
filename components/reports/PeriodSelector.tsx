"use client";

import { SegmentedControl, type SegmentedOption } from "@/components/ui/SegmentedControl";

const PERIODS: SegmentedOption<string>[] = [
  { label: "Monthly", value: "1" },
  { label: "6 Months", value: "6" },
  { label: "Annual", value: "12" },
];

interface PeriodSelectorProps {
  value: number;
  onChange: (months: number) => void;
}

export const PeriodSelector = ({ value, onChange }: PeriodSelectorProps) => (
  <SegmentedControl
    options={PERIODS}
    value={String(value)}
    onChange={(v) => onChange(Number(v))}
    ariaLabel="Report period"
    className="[&_button]:px-3 [&_button]:text-xs"
  />
);
