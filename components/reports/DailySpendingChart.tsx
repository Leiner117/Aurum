"use client";

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { formatCompactCurrency, formatCurrency } from "@/lib/currency/format";
import type { DailySpending } from "@/viewModels/useReportsViewModel";
import {
  CHART_ANIMATION_MS,
  CHART_AXIS_TICK,
  CHART_GOLD_AREA_ID,
  CHART_GRID_STROKE,
  CHART_HEIGHT,
  CHART_TOOLTIP_ITEM_STYLE,
  CHART_TOOLTIP_LABEL_STYLE,
  CHART_TOOLTIP_STYLE,
} from "./chart.theme";
import { ChartEmpty } from "./ChartEmpty";

interface DailySpendingChartProps {
  data: DailySpending[];
  currency: string;
}

export const DailySpendingChart = ({ data, currency }: DailySpendingChartProps) => {
  if (!data.length) return <ChartEmpty message="No data for this month." />;

  return (
    <ResponsiveContainer width="100%" height={CHART_HEIGHT.line}>
      <AreaChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id={CHART_GOLD_AREA_ID} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-gold-500)" stopOpacity={0.28} />
            <stop offset="100%" stopColor="var(--color-gold-500)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID_STROKE} vertical={false} />
        <XAxis dataKey="day" tick={CHART_AXIS_TICK} axisLine={false} tickLine={false} interval={4} />
        <YAxis
          tick={CHART_AXIS_TICK}
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => formatCompactCurrency(Number(v), currency)}
          width={64}
        />
        <Tooltip
          formatter={(value) => formatCurrency(Number(value ?? 0), currency)}
          contentStyle={CHART_TOOLTIP_STYLE}
          labelStyle={CHART_TOOLTIP_LABEL_STYLE}
          itemStyle={CHART_TOOLTIP_ITEM_STYLE}
          cursor={{ stroke: "var(--color-border-strong)", strokeDasharray: "3 3" }}
        />
        <Area
          type="monotone"
          dataKey="total"
          stroke="var(--color-primary)"
          strokeWidth={2}
          fill={`url(#${CHART_GOLD_AREA_ID})`}
          dot={false}
          activeDot={{ r: 4, fill: "var(--color-primary)", stroke: "var(--color-surface)", strokeWidth: 2 }}
          animationDuration={CHART_ANIMATION_MS}
          animationEasing="ease-out"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};
