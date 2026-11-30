"use client";

import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/Skeleton";
import { CHART_HEIGHT } from "./chart.theme";

// Recharts is heavy: load chart code after the page shell, behind a same-size skeleton (no layout shift)
const chartSkeleton = (height: number) => {
  const ChartSkeleton = () => <Skeleton className="w-full rounded-xl" style={{ height }} />;
  return ChartSkeleton;
};

export const SpendingByCategoryChart = dynamic(
  () => import("./SpendingByCategoryChart").then((m) => m.SpendingByCategoryChart),
  { ssr: false, loading: chartSkeleton(CHART_HEIGHT.pie) }
);

export const MonthlyTrendChart = dynamic(
  () => import("./MonthlyTrendChart").then((m) => m.MonthlyTrendChart),
  { ssr: false, loading: chartSkeleton(CHART_HEIGHT.bar) }
);

export const DailySpendingChart = dynamic(
  () => import("./DailySpendingChart").then((m) => m.DailySpendingChart),
  { ssr: false, loading: chartSkeleton(CHART_HEIGHT.line) }
);
