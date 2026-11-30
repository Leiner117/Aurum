"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, NAV_ITEM_STEP_REM, isNavItemActive } from "@/constants/navigation.constants";

interface NavLinksProps {
  onNavigate?: () => void;
}

// Nav list with a single gold pill that slides to the active item (transform only)
export const NavLinks = ({ onNavigate }: NavLinksProps) => {
  const pathname = usePathname();
  const activeIndex = NAV_ITEMS.findIndex((item) => isNavItemActive(pathname, item.href));

  return (
    <nav className="relative flex flex-col gap-1" aria-label="Main">
      {activeIndex >= 0 && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-9 rounded-[var(--radius-control)] bg-[var(--color-primary)] shadow-e1 transition-transform duration-300 ease-out-soft"
          style={{ transform: `translateY(${activeIndex * NAV_ITEM_STEP_REM}rem)` }}
        />
      )}
      {NAV_ITEMS.map((item, index) => {
        const Icon = item.icon;
        const isActive = index === activeIndex;
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative z-10 flex h-9 items-center gap-3 rounded-[var(--radius-control)] px-3 text-sm font-medium",
              "transition-[color,background-color] duration-200",
              isActive
                ? "text-[var(--color-primary-foreground)]"
                : "text-[var(--color-muted-foreground)] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-foreground)]"
            )}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
};
