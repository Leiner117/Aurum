"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle, AlertCircle, AlertTriangle, Info, X } from "lucide-react";
import { TOAST_SWIPE_DISMISS_PX } from "@/constants/motion.constants";

type ToastVariant = "success" | "error" | "warning" | "info";

interface ToastProps {
  message: string;
  variant: ToastVariant;
  onClose: () => void;
  isLeaving?: boolean;
}

const variantConfig: Record<ToastVariant, { icon: React.ReactNode; accent: string }> = {
  success: {
    icon: <CheckCircle className="h-4 w-4 text-[var(--color-success)]" />,
    accent: "bg-[var(--color-success-soft)]",
  },
  error: {
    icon: <AlertCircle className="h-4 w-4 text-[var(--color-danger)]" />,
    accent: "bg-[var(--color-danger-soft)]",
  },
  warning: {
    icon: <AlertTriangle className="h-4 w-4 text-[var(--color-warning)]" />,
    accent: "bg-[var(--color-warning-soft)]",
  },
  info: {
    icon: <Info className="h-4 w-4 text-[var(--color-info)]" />,
    accent: "bg-[var(--color-info-soft)]",
  },
};

export const Toast = ({ message, variant, onClose, isLeaving = false }: ToastProps) => {
  const { icon, accent } = variantConfig[variant];
  const ref = useRef<HTMLDivElement>(null);
  const startX = useRef<number | null>(null);

  // Horizontal swipe to dismiss (touch); the element follows the finger via transform
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse") return;
    startX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (startX.current === null || !ref.current) return;
    const dx = e.clientX - startX.current;
    ref.current.style.transform = `translateX(${dx}px)`;
    ref.current.style.opacity = String(Math.max(0, 1 - Math.abs(dx) / 200));
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (startX.current === null || !ref.current) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    const el = ref.current;
    el.style.transition = "transform 180ms ease-out, opacity 180ms ease-out";
    if (Math.abs(dx) > TOAST_SWIPE_DISMISS_PX) {
      el.style.transform = `translateX(${dx > 0 ? 120 : -120}%)`;
      el.style.opacity = "0";
      setTimeout(onClose, 160);
    } else {
      el.style.transform = "";
      el.style.opacity = "";
    }
  };

  return (
    <div
      ref={ref}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className={cn(
        "pointer-events-auto relative flex w-full touch-pan-y items-start gap-3 overflow-hidden rounded-[var(--radius-card)] border px-4 py-3",
        "border-[var(--color-border)] bg-[var(--color-surface-raised)] shadow-e3",
        "sm:w-auto sm:min-w-[280px] sm:max-w-sm",
        isLeaving ? "animate-toast-out" : "animate-toast-in"
      )}
      role={variant === "error" ? "alert" : "status"}
    >
      <span className={cn("absolute inset-y-0 left-0 w-1", accent)} aria-hidden="true" />
      <span className={cn("mt-0.5 shrink-0 rounded-full p-1", accent)}>{icon}</span>
      <p className="flex-1 self-center text-sm text-[var(--color-foreground)]">{message}</p>
      <button
        onClick={onClose}
        className="relative shrink-0 rounded-md p-1 text-[var(--color-muted-foreground)] transition-colors before:absolute before:-inset-2 before:content-[''] hover:bg-[var(--color-surface-hover)] hover:text-[var(--color-foreground)]"
        aria-label="Dismiss"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
};
