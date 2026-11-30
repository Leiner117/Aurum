"use client";

import { cn } from "@/lib/utils";
import { hapticTap } from "@/lib/native/haptics";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
}

export const Switch = ({ checked, onChange, disabled, label }: SwitchProps) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    disabled={disabled}
    onClick={() => {
      hapticTap();
      onChange(!checked);
    }}
    className={cn(
      "relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent",
      "transition-colors duration-200 ease-out-soft",
      "disabled:cursor-not-allowed disabled:opacity-50",
      checked ? "bg-[var(--color-primary)]" : "bg-[var(--color-border-strong)]"
    )}
  >
    <span
      className={cn(
        "pointer-events-none inline-block h-5 w-5 rounded-full bg-white shadow-e1",
        "transition-transform duration-300 ease-spring",
        checked ? "translate-x-5" : "translate-x-0"
      )}
    />
  </button>
);
