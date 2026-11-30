import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Skeleton } from "@/components/ui/Skeleton";
import { cn } from "@/lib/utils";
import { CHART_HEIGHT } from "./chart.theme";

interface ChartCardProps {
  title: string;
  isLoading?: boolean;
  children: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
  /** Skeleton height while loading — match the chart to avoid layout shift */
  skeletonHeight?: number;
}

export const ChartCard = ({
  title,
  isLoading,
  children,
  action,
  className,
  skeletonHeight = CHART_HEIGHT.bar,
}: ChartCardProps) => {
  return (
    <Card className={cn("flex flex-col", className)}>
      <CardHeader>
        <h3 className="text-sm font-semibold text-[var(--color-foreground)]">{title}</h3>
        {action}
      </CardHeader>
      <CardBody className="flex-1">
        {isLoading ? (
          <Skeleton className="w-full rounded-xl" style={{ height: skeletonHeight }} />
        ) : (
          <div className="animate-fade-in">{children}</div>
        )}
      </CardBody>
    </Card>
  );
};
