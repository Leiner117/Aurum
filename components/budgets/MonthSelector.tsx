"use client";

import { PeriodStepper } from "./PeriodStepper";

const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

interface MonthSelectorProps {
  month: number;
  year: number;
  onChange: (month: number, year: number) => void;
}

export const MonthSelector = ({ month, year, onChange }: MonthSelectorProps) => {
  const prev = () => {
    if (month === 1) onChange(12, year - 1);
    else onChange(month - 1, year);
  };

  const next = () => {
    if (month === 12) onChange(1, year + 1);
    else onChange(month + 1, year);
  };

  return (
    <PeriodStepper
      label={`${MONTH_NAMES[month - 1]} ${year}`}
      periodKey={`${year}-${month}`}
      onPrev={prev}
      onNext={next}
      prevLabel="Previous month"
      nextLabel="Next month"
      minWidthClass="min-w-[130px]"
    />
  );
};
