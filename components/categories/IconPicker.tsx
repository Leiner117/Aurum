"use client";

import { cn } from "@/lib/utils";
import { CATEGORY_ICONS } from "@/constants/categories.constants";
import { CategoryIcon } from "./CategoryIcon";

interface IconPickerProps {
  value: string;
  color: string;
  onChange: (icon: string) => void;
}

export const IconPicker = ({ value, color, onChange }: IconPickerProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORY_ICONS.map((icon) => (
        <button
          key={icon}
          type="button"
          onClick={() => onChange(icon)}
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border",
            "transition-[transform,background-color,border-color] duration-200 ease-out-soft active:scale-90",
            "hover:border-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]",
            value === icon
              ? "scale-105 border-transparent shadow-e2"
              : "border-[var(--color-border)] bg-[var(--color-surface)]"
          )}
          style={value === icon ? { backgroundColor: color } : undefined}
          aria-label={`Select icon ${icon}`}
          title={icon}
        >
          <CategoryIcon
            name={icon}
            className="h-4 w-4"
            color={value === icon ? "#ffffff" : "var(--color-muted-foreground)"}
          />
        </button>
      ))}
    </div>
  );
};
