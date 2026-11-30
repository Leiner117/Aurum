import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "info" | "primary";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-[var(--color-muted)] text-[var(--color-muted-foreground)]",
  success: "bg-[var(--color-success-soft)] text-[var(--color-success-text)]",
  warning: "bg-[var(--color-warning-soft)] text-[var(--color-warning-text)]",
  danger: "bg-[var(--color-danger-soft)] text-[var(--color-danger-text)]",
  info: "bg-[var(--color-info-soft)] text-[var(--color-info-text)]",
  primary: "bg-[var(--color-primary-soft)] text-[var(--color-primary-text)]",
};

export const Badge = ({ children, variant = "default", className }: BadgeProps) => {
  return (
    <span
      className={cn(
        "num inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        "transition-colors duration-200",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
};
