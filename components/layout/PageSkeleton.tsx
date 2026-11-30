import { Skeleton, SkeletonCard, SkeletonList } from "@/components/ui/Skeleton";

type PageSkeletonVariant = "dashboard" | "list" | "cards" | "charts" | "form";

interface PageSkeletonProps {
  variant?: PageSkeletonVariant;
}

const Header = () => (
  <div className="flex items-start justify-between gap-4">
    <div className="space-y-2">
      <Skeleton className="h-6 w-40" />
      <Skeleton className="h-4 w-56" />
    </div>
    <Skeleton className="h-8 w-28 rounded-[var(--radius-control)]" />
  </div>
);

const CardGrid = ({ count, className }: { count: number; className: string }) => (
  <div className={className}>
    {Array.from({ length: count }, (_, i) => (
      <SkeletonCard key={i} />
    ))}
  </div>
);

const ChartBlock = ({ className = "" }: { className?: string }) => (
  <div className={`rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-e1 ${className}`}>
    <Skeleton className="mb-4 h-4 w-32" />
    <Skeleton className="h-[240px] w-full rounded-xl" />
  </div>
);

// Route-level loading UI shaped like the page it stands in for (no layout jump on arrival)
export const PageSkeleton = ({ variant = "list" }: PageSkeletonProps) => (
  <div className="animate-fade-in space-y-6" aria-busy="true" aria-label="Loading">
    <Header />
    {variant === "dashboard" && (
      <>
        <CardGrid count={4} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" />
        <Skeleton className="h-14 w-full rounded-[var(--radius-card)]" />
        <div className="grid gap-4 lg:grid-cols-3">
          <ChartBlock />
          <ChartBlock className="lg:col-span-2" />
        </div>
      </>
    )}
    {variant === "list" && (
      <>
        <Skeleton className="h-10 w-full rounded-[var(--radius-control)]" />
        <SkeletonList rows={7} />
      </>
    )}
    {variant === "cards" && (
      <>
        <Skeleton className="h-28 w-full rounded-[var(--radius-card)]" />
        <CardGrid count={6} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" />
      </>
    )}
    {variant === "charts" && (
      <>
        <CardGrid count={3} className="grid grid-cols-2 gap-4 sm:grid-cols-3" />
        <div className="grid gap-4 lg:grid-cols-2">
          <ChartBlock />
          <ChartBlock />
        </div>
      </>
    )}
    {variant === "form" && <SkeletonList rows={5} />}
  </div>
);
