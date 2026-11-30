import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { type InputHTMLAttributes, forwardRef } from "react";

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

// Native checkbox (keeps keyboard + screen reader behavior) with a themed, animated check
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(({ className, ...props }, ref) => (
  <span className={cn("relative inline-flex h-5 w-5 shrink-0", className)}>
    <input
      ref={ref}
      type="checkbox"
      className={cn(
        "peer h-5 w-5 cursor-pointer appearance-none rounded-md border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)]",
        "transition-[background-color,border-color,transform] duration-200 ease-out-soft active:scale-90",
        "checked:border-[var(--color-primary)] checked:bg-[var(--color-primary)]",
        "disabled:cursor-not-allowed disabled:opacity-50"
      )}
      {...props}
    />
    <Check
      aria-hidden="true"
      strokeWidth={3}
      className="pointer-events-none absolute inset-0.5 h-4 w-4 scale-50 text-[var(--color-primary-foreground)] opacity-0 transition-[transform,opacity] duration-200 ease-spring peer-checked:scale-100 peer-checked:opacity-100"
    />
  </span>
));

Checkbox.displayName = "Checkbox";
