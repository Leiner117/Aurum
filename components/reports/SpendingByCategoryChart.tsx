"use client";

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { formatCurrency } from "@/lib/currency/format";
import type { CategorySpending } from "@/viewModels/useReportsViewModel";
import {
  CHART_ANIMATION_MS,
  CHART_HEIGHT,
  CHART_TOOLTIP_ITEM_STYLE,
  CHART_TOOLTIP_STYLE,
} from "./chart.theme";
import { ChartEmpty } from "./ChartEmpty";

interface SpendingByCategoryChartProps {
  data: CategorySpending[];
  currency: string;
}

export const SpendingByCategoryChart = ({ data, currency }: SpendingByCategoryChartProps) => {
  if (!data.length) return <ChartEmpty message="No spending data for this period." />;

  return (
    <ResponsiveContainer width="100%" height={CHART_HEIGHT.pie}>
      <PieChart>
        <Pie
          data={data}
          dataKey="total"
          nameKey="category_name"
          cx="50%"
          cy="45%"
          innerRadius={62}
          outerRadius={98}
          paddingAngle={2}
          cornerRadius={4}
          stroke="var(--color-surface)"
          strokeWidth={2}
          animationDuration={CHART_ANIMATION_MS}
          animationEasing="ease-out"
        >
          {data.map((entry) => (
            <Cell key={entry.category_id ?? "none"} fill={entry.category_color} />
          ))}
        </Pie>
        <Tooltip
          formatter={(value) => formatCurrency(Number(value ?? 0), currency)}
          contentStyle={CHART_TOOLTIP_STYLE}
          itemStyle={CHART_TOOLTIP_ITEM_STYLE}
        />
        <Legend
          iconType="circle"
          iconSize={8}
          formatter={(value) => (
            <span style={{ fontSize: 12, color: "var(--color-muted-foreground)" }}>{value}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};
