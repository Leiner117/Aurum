import { BarChart3 } from "lucide-react";

export const ChartEmpty = ({ message }: { message: string }) => (
  <div className="flex animate-fade-in flex-col items-center justify-center gap-2 py-10 text-center">
    <BarChart3 className="h-6 w-6 text-[var(--color-muted-foreground)] opacity-60" />
    <p className="text-sm text-[var(--color-muted-foreground)]">{message}</p>
  </div>
);
