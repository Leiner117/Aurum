"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { formatCompactCurrency, formatCurrency } from "@/lib/currency/format";
import type { MonthlyTrend } from "@/viewModels/useReportsViewModel";
import {
  CHART_ANIMATION_MS,
  CHART_AXIS_TICK,
  CHART_GOLD_GRADIENT_ID,
  CHART_GRID_STROKE,
  CHART_HEIGHT,
  CHART_TOOLTIP_ITEM_STYLE,
  CHART_TOOLTIP_LABEL_STYLE,
  CHART_TOOLTIP_STYLE,
} from "./chart.theme";
import { ChartEmpty } from "./ChartEmpty";

interface MonthlyTrendChartProps {
  data: MonthlyTrend[];
  currency: string;
}

export const MonthlyTrendChart = ({ data, currency }: MonthlyTrendChartProps) => {
  if (!data.length) return <ChartEmpty message="No data available." />;

  return (
    <ResponsiveContainer width="100%" height={CHART_HEIGHT.bar}>
      <BarChart data={data} margin={{ top: 8, right: 4, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id={CHART_GOLD_GRADIENT_ID} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-gold-400)" />
            <stop offset="100%" stopColor="var(--color-gold-600)" />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={CHART_GRID_STROKE} vertical={false} />
        <XAxis dataKey="month" tick={CHART_AXIS_TICK} axisLine={false} tickLine={false} />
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
          cursor={{ fill: "var(--color-surface-hover)", radius: 8 }}
        />
        <Bar
          dataKey="total"
          fill={`url(#${CHART_GOLD_GRADIENT_ID})`}
          radius={[6, 6, 0, 0]}
          maxBarSize={56}
          animationDuration={CHART_ANIMATION_MS}
          animationEasing="ease-out"
        />
      </BarChart>
    </ResponsiveContainer>
  );
};
