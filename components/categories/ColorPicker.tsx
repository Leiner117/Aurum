"use client";

import { cn } from "@/lib/utils";
import { CATEGORY_COLORS } from "@/constants/categories.constants";
import { Check } from "lucide-react";

interface ColorPickerProps {
  value: string;
  onChange: (color: string) => void;
}

export const ColorPicker = ({ value, onChange }: ColorPickerProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORY_COLORS.map((color) => (
        <button
          key={color}
          type="button"
          onClick={() => onChange(color)}
          className={cn(
            "h-8 w-8 rounded-full ring-offset-[var(--color-surface-raised)] transition-transform duration-200 ease-spring hover:scale-110 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
            value === color && "ring-2 ring-offset-2 ring-[var(--color-primary)]"
          )}
          style={{ backgroundColor: color }}
          aria-label={`Select color ${color}`}
        >
          {value === color && (
            <Check className="mx-auto h-3.5 w-3.5 animate-pop text-white" strokeWidth={3} />
          )}
        </button>
      ))}
    </div>
  );
};
