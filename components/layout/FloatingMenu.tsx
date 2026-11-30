"use client";

import { cn } from "@/lib/utils";
import { useFloatingMenuViewModel } from "@/viewModels/useFloatingMenuViewModel";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useBackHandler } from "@/lib/native/back-button";
import { usePresence } from "@/lib/ui/use-presence";
import { FLOATING_MENU_ITEMS } from "@/constants/navigation.constants";
import { EXIT_BASE_MS, STAGGER_STEP_MS } from "@/constants/motion.constants";

const MENU_ID = "floating-menu";

export const FloatingMenu = () => {
  const {
    isOpen,
    pos,
    isDragging,
    containerRef,
    close,
    isActive,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  } = useFloatingMenuViewModel();
  const { isMounted, isExiting } = usePresence(isOpen, EXIT_BASE_MS + STAGGER_STEP_MS * 2);

  useBackHandler(isOpen, close);

  const lastIndex = FLOATING_MENU_ITEMS.length - 1;

  return (
    <>
      {isMounted && (
        <div
          className={cn(
            "fixed inset-0 z-30 bg-[var(--color-scrim)] opacity-50",
            isExiting ? "animate-fade-out pointer-events-none" : "animate-fade-in"
          )}
          onClick={close}
          aria-hidden="true"
        />
      )}

      <div
        ref={containerRef}
        className="fixed z-40 will-change-transform"
        style={{ bottom: `calc(${pos.bottom}px + env(safe-area-inset-bottom))`, right: pos.right }}
      >
        {isMounted && (
          <div
            id={MENU_ID}
            className={cn("absolute bottom-full right-0 mb-3 flex flex-col items-end gap-3", isExiting && "pointer-events-none")}
          >
            {FLOATING_MENU_ITEMS.map((item, index) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              // Items closest to the button animate first; on exit, the farthest leave first
              const order = isExiting ? index : lastIndex - index;

              return (
                <div
                  key={item.href}
                  className={cn("origin-bottom-right", isExiting ? "animate-scale-out" : "animate-scale-in")}
                  style={{ animationDelay: `${order * STAGGER_STEP_MS}ms` }}
                >
                  <Link
                    href={item.href}
                    onClick={close}
                    className={cn(
                      "pressable flex items-center gap-2.5 whitespace-nowrap rounded-full py-2.5 pl-3 pr-5 text-sm font-medium shadow-e2",
                      active
                        ? "bg-[var(--color-primary)] text-[var(--color-primary-foreground)]"
                        : "border border-[var(--color-border)] bg-[var(--color-surface-raised)] text-[var(--color-foreground)] hover:border-transparent hover:bg-[var(--color-primary)] hover:text-[var(--color-primary-foreground)]"
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                </div>
              );
            })}
          </div>
        )}

        <button
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls={MENU_ID}
          className={cn(
            "flex h-12 w-12 touch-none select-none items-center justify-center rounded-full",
            "bg-[var(--color-primary)] text-[var(--color-primary-foreground)] shadow-e3",
            "transition-[transform,background-color] duration-300 ease-spring hover:bg-[var(--color-primary-hover)]",
            isDragging ? "scale-95 cursor-grabbing" : "cursor-grab"
          )}
        >
          <Plus
            className={cn(
              "h-5 w-5 transition-transform duration-300 ease-out-soft",
              isOpen && "rotate-45"
            )}
          />
        </button>
      </div>
    </>
  );
};
