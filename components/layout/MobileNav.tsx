"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { useBackHandler } from "@/lib/native/back-button";
import { hapticTap } from "@/lib/native/haptics";
import { usePresence } from "@/lib/ui/use-presence";
import { useScrollLock } from "@/lib/ui/use-scroll-lock";
import { useFocusTrap } from "@/lib/ui/use-focus-trap";
import { EXIT_SLOW_MS } from "@/constants/motion.constants";
import { IconButton } from "@/components/ui/IconButton";
import { BrandMark } from "./BrandMark";
import { NavLinks } from "./NavLinks";

const DRAWER_ID = "mobile-nav-drawer";

export const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { isMounted, isExiting } = usePresence(isOpen, EXIT_SLOW_MS);
  const drawerRef = useRef<HTMLDivElement>(null);
  const close = () => setIsOpen(false);

  useBackHandler(isOpen, close);
  useScrollLock(isOpen);
  useFocusTrap(drawerRef, isOpen);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <IconButton
        label="Open menu"
        className="lg:hidden"
        aria-expanded={isOpen}
        aria-controls={DRAWER_ID}
        onClick={() => {
          hapticTap();
          setIsOpen(true);
        }}
      >
        <Menu className="h-4 w-4 text-[var(--color-foreground)]" />
      </IconButton>

      {isMounted &&
        createPortal(
          <div className={cn("fixed inset-0 z-50 lg:hidden", isExiting && "pointer-events-none")}>
            <div
              aria-hidden="true"
              className={cn("absolute inset-0 bg-[var(--color-scrim)]", isExiting ? "animate-fade-out" : "animate-fade-in")}
              onClick={close}
            />
            <div
              id={DRAWER_ID}
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
              tabIndex={-1}
              className={cn(
                "absolute bottom-0 left-0 top-0 flex w-72 max-w-[85vw] flex-col outline-none",
                "rounded-r-[var(--radius-sheet)] bg-[var(--color-surface-raised)] shadow-e3",
                "pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)]",
                isExiting ? "animate-drawer-out" : "animate-drawer-in"
              )}
            >
              <div className="flex h-14 items-center justify-between px-4">
                <BrandMark />
                <IconButton label="Close menu" onClick={close}>
                  <X className="h-4 w-4" />
                </IconButton>
              </div>
              <div className="scroll-area flex-1 overflow-y-auto px-3 py-3">
                <NavLinks onNavigate={close} />
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
