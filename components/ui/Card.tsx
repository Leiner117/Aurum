import { cn } from "@/lib/utils";

type CardElevation = "flat" | "e1" | "e2" | "e3";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  elevation?: CardElevation;
  interactive?: boolean;
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}

const ELEVATION_CLASSES: Record<CardElevation, string> = {
  flat: "",
  e1: "shadow-e1",
  e2: "shadow-e2",
  e3: "shadow-e3",
};

export const Card = ({ children, className, elevation = "e1", interactive = false }: CardProps) => {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-card)] border border-[var(--color-border)]",
        "bg-[var(--color-surface)]",
        ELEVATION_CLASSES[elevation],
        interactive &&
          "pressable cursor-pointer transition-[transform,border-color,box-shadow] duration-200 ease-out-soft hover:border-[var(--color-border-strong)] hover:shadow-e2",
        className
      )}
    >
      {children}
    </div>
  );
};

export const CardHeader = ({ children, className }: CardHeaderProps) => {
  return (
    <div
      className={cn(
        "flex items-center justify-between px-5 py-4",
        "border-b border-[var(--color-border)]",
        className
      )}
    >
      {children}
    </div>
  );
};

export const CardBody = ({ children, className }: CardBodyProps) => {
  return (
    <div className={cn("px-5 py-4", className)}>
      {children}
    </div>
  );
};
