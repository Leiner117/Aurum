import type { CSSProperties } from "react";

// Shared Recharts styling so every chart looks the same in both themes
export const CHART_TOOLTIP_STYLE: CSSProperties = {
  backgroundColor: "var(--color-surface-raised)",
  border: "1px solid var(--color-border)",
  borderRadius: "12px",
  boxShadow: "var(--shadow-e2)",
  fontSize: "12px",
  padding: "8px 12px",
  color: "var(--color-foreground)",
};

export const CHART_TOOLTIP_LABEL_STYLE: CSSProperties = {
  color: "var(--color-muted-foreground)",
  marginBottom: 2,
};

export const CHART_TOOLTIP_ITEM_STYLE: CSSProperties = {
  color: "var(--color-foreground)",
  fontWeight: 600,
  fontVariantNumeric: "tabular-nums",
};

export const CHART_AXIS_TICK = { fontSize: 11, fill: "var(--color-muted-foreground)" };

export const CHART_GRID_STROKE = "var(--color-border)";

export const CHART_ANIMATION_MS = 700;

export const CHART_GOLD_GRADIENT_ID = "aurum-gold-gradient";
export const CHART_GOLD_AREA_ID = "aurum-gold-area";

export const CHART_HEIGHT = {
  pie: 280,
  bar: 240,
  line: 240,
} as const;
