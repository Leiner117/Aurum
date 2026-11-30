"use client";

import { useEffect, useState } from "react";
import { useAppSelector } from "@/store/hooks";
import { REFRESH_INDICATOR_DELAY_MS } from "@/constants/motion.constants";

export interface RefreshIndicatorViewModelReturn {
  isVisible: boolean;
}

// A background refetch of data that is already on screen (stale-while-revalidate).
// Initial loads with no data show skeletons instead, so they don't count here.
export const useRefreshIndicatorViewModel = (): RefreshIndicatorViewModelReturn => {
  const isRefreshing = useAppSelector(
    (s) =>
      (s.expenses.isLoading && s.expenses.items.length > 0) ||
      (s.accounts.isLoading && s.accounts.items.length > 0) ||
      (s.categories.isLoading && s.categories.items.length > 0) ||
      (s.budgets.isLoading && s.budgets.summaries.length > 0) ||
      (s.goals.isLoading && s.goals.items.length > 0) ||
      (s.transfers.isLoading && s.transfers.items.length > 0) ||
      (s.recurring.isLoading && s.recurring.items.length > 0) ||
      (s.reports.isLoading && s.reports.rawRows.length > 0)
  );
  const [isVisible, setIsVisible] = useState(false);

  // Only show the bar when a refresh is slow enough to notice
  useEffect(() => {
    if (!isRefreshing) {
      setIsVisible(false);
      return;
    }
    const timer = setTimeout(() => setIsVisible(true), REFRESH_INDICATOR_DELAY_MS);
    return () => clearTimeout(timer);
  }, [isRefreshing]);

  return { isVisible };
};
