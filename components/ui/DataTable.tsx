import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { IconButton } from "./IconButton";
import { Skeleton } from "./Skeleton";

const SKELETON_ROWS = 6;

export interface Column<T> {
  key: string;
  header: string;
  cell: (row: T) => React.ReactNode;
  className?: string;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  keyExtractor: (row: T) => string;
  isLoading?: boolean;
  currentPage: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  emptyState?: React.ReactNode;
}

export const DataTable = <T,>({
  columns,
  data,
  keyExtractor,
  isLoading = false,
  currentPage,
  totalPages,
  totalCount,
  pageSize,
  onPageChange,
  emptyState,
}: DataTableProps<T>) => {
  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalCount);

  return (
    <div className="flex flex-col gap-3">
      {/* Table */}
      <div className="overflow-x-auto rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-e1">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-muted)]">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={cn(
                    "px-4 py-3 text-left text-[11px] font-semibold uppercase tracking-wider",
                    "text-[var(--color-muted-foreground)]",
                    col.className
                  )}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={cn("transition-opacity duration-200", isLoading && data.length > 0 && "opacity-60")}>
            {isLoading && data.length === 0 ? (
              Array.from({ length: SKELETON_ROWS }, (_, i) => (
                <tr key={i} className="border-b border-[var(--color-border)] last:border-0">
                  {columns.map((col) => (
                    <td key={col.key} className={cn("px-4 py-3.5", col.className)}>
                      <Skeleton className="h-4 w-full max-w-[8rem]" />
                    </td>
                  ))}
                </tr>
              ))
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="py-0">
                  {emptyState}
                </td>
              </tr>
            ) : (
              data.map((row) => (
                <tr
                  key={keyExtractor(row)}
                  className="border-b border-[var(--color-border)] transition-colors duration-150 last:border-0 hover:bg-[var(--color-surface-hover)]"
                >
                  {columns.map((col) => (
                    <td key={col.key} className={cn("px-4 py-3", col.className)}>
                      {col.cell(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalCount > 0 && (
        <div className="num flex items-center justify-between px-1 text-sm text-[var(--color-muted-foreground)]">
          <span>
            Showing {start}–{end} of {totalCount}
          </span>
          <div className="flex items-center gap-1">
            <IconButton
              label="Previous page"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage <= 1 || isLoading}
            >
              <ChevronLeft className="h-4 w-4" />
            </IconButton>
            <span className="px-2 font-medium text-[var(--color-foreground)]">
              {currentPage} / {totalPages}
            </span>
            <IconButton
              label="Next page"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages || isLoading}
            >
              <ChevronRight className="h-4 w-4" />
            </IconButton>
          </div>
        </div>
      )}
    </div>
  );
};
