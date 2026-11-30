import { cn } from "@/lib/utils";
import { type ButtonHTMLAttributes, forwardRef } from "react";

type IconButtonVariant = "ghost" | "danger" | "subtle";
type IconButtonSize = "sm" | "md";

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label"> {
  label: string;
  variant?: IconButtonVariant;
  size?: IconButtonSize;
}

const variantClasses: Record<IconButtonVariant, string> = {
  ghost:
    "text-[var(--color-muted-foreground)] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-foreground)]",
  danger:
    "text-[var(--color-muted-foreground)] hover:bg-[var(--color-danger-soft)] hover:text-[var(--color-danger)]",
  subtle:
    "bg-[var(--color-muted)] text-[var(--color-foreground)] hover:bg-[var(--color-surface-hover)]",
};

// Visual size stays compact; the ::before layer extends the touch target to ~44px
const sizeClasses: Record<IconButtonSize, string> = {
  sm: "h-8 w-8 before:-inset-1.5",
  md: "h-9 w-9 before:-inset-1",
};

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ label, variant = "ghost", size = "sm", className, type = "button", children, ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        "relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-[var(--radius-control)]",
        "before:absolute before:content-['']",
        "transition-[transform,background-color,color] duration-150 ease-out-soft",
        "active:scale-90 motion-reduce:active:scale-100",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  )
);

IconButton.displayName = "IconButton";
