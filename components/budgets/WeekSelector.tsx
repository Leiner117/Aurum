"use client";

import { formatWeekLabel, getISOWeeksInYear } from "@/lib/week-utils";
import { PeriodStepper } from "./PeriodStepper";

interface WeekSelectorProps {
  week: number;
  year: number;
  onChange: (week: number, year: number) => void;
}

export const WeekSelector = ({ week, year, onChange }: WeekSelectorProps) => {
  const prev = () => {
    if (week === 1) {
      const prevYear = year - 1;
      onChange(getISOWeeksInYear(prevYear), prevYear);
    } else {
      onChange(week - 1, year);
    }
  };

  const next = () => {
    if (week === getISOWeeksInYear(year)) {
      onChange(1, year + 1);
    } else {
      onChange(week + 1, year);
    }
  };

  return (
    <PeriodStepper
      label={`${formatWeekLabel(week, year)}, ${year}`}
      periodKey={`${year}-w${week}`}
      onPrev={prev}
      onNext={next}
      prevLabel="Previous week"
      nextLabel="Next week"
      minWidthClass="min-w-[200px]"
    />
  );
};
