"use client";

import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useBackHandler } from "@/lib/native/back-button";
import { usePresence } from "@/lib/ui/use-presence";
import { useMediaQuery } from "@/lib/ui/use-media-query";
import { useScrollLock } from "@/lib/ui/use-scroll-lock";
import { useFocusTrap } from "@/lib/ui/use-focus-trap";
import { useSheetDrag } from "@/lib/ui/use-sheet-drag";
import { EXIT_SLOW_MS, MQ_DESKTOP } from "@/constants/motion.constants";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-lg",
};

// Bottom sheet on phones (drag down to close), centered dialog on larger screens
export const Modal = ({ isOpen, onClose, title, children, size = "md" }: ModalProps) => {
  const { isMounted, isExiting } = usePresence(isOpen, EXIT_SLOW_MS);
  const isDesktop = useMediaQuery(MQ_DESKTOP);
  const panelRef = useRef<HTMLDivElement>(null);
  // A drag-dismissed sheet is already off-screen, so it skips the exit keyframes
  const [dragDismissed, setDragDismissed] = useState(false);
  const drag = useSheetDrag(panelRef, () => {
    setDragDismissed(true);
    onClose();
  });

  useEffect(() => {
    if (isOpen) setDragDismissed(false);
  }, [isOpen]);

  // Keep showing the last content while the exit animation plays, even if the
  // parent already cleared the data it renders (e.g. `{editItem && <Form />}`)
  const lastContent = useRef({ title, children });
  if (isOpen) lastContent.current = { title, children };
  const shown = isOpen ? { title, children } : lastContent.current;

  useBackHandler(isOpen, onClose);
  useScrollLock(isOpen);
  useFocusTrap(panelRef, isOpen);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isMounted) return null;

  const panelAnimation = isDesktop
    ? isExiting ? "animate-scale-out" : "animate-scale-in"
    : isExiting ? (dragDismissed ? "" : "animate-sheet-out") : "animate-sheet-in";

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-50 flex justify-center",
        isDesktop ? "items-center p-4" : "items-end",
        isExiting && "pointer-events-none"
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 bg-[var(--color-scrim)] sm:backdrop-blur-[2px]",
          isExiting ? "animate-fade-out" : "animate-fade-in"
        )}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        className={cn(
          "relative flex w-full flex-col bg-[var(--color-surface-raised)] shadow-e3 outline-none",
          "border border-[var(--color-border)]",
          isDesktop
            ? "max-h-[90dvh] rounded-[var(--radius-sheet)]"
            : "max-h-[92dvh] rounded-t-[var(--radius-sheet)] border-b-0 pb-[env(safe-area-inset-bottom)]",
          sizeClasses[size],
          panelAnimation
        )}
        role="dialog"
        aria-modal="true"
        aria-label={shown.title}
        tabIndex={-1}
      >
        {!isDesktop && (
          <div {...drag} className="flex shrink-0 touch-none cursor-grab justify-center pb-1 pt-3">
            <span className="h-1.5 w-10 rounded-full bg-[var(--color-border-strong)]" aria-hidden="true" />
          </div>
        )}
        {shown.title && (
          <div
            {...(!isDesktop ? drag : {})}
            className={cn(
              "flex shrink-0 items-center justify-between border-b border-[var(--color-border)] px-5",
              isDesktop ? "py-4" : "touch-none pb-3 pt-1"
            )}
          >
            <h2 className="text-base font-semibold text-[var(--color-foreground)]">{shown.title}</h2>
            <button
              onClick={onClose}
              onPointerDown={(e) => e.stopPropagation()}
              className="relative rounded-lg p-1.5 text-[var(--color-muted-foreground)] transition-colors before:absolute before:-inset-1.5 before:content-[''] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-foreground)]"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
        <div className="scroll-area overflow-y-auto px-5 py-4">{shown.children}</div>
      </div>
    </div>,
    document.body
  );
};
