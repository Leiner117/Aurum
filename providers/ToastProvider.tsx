"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { Toast } from "@/components/ui/Toast";
import { hapticFeedback } from "@/lib/native/haptics";
import { EXIT_BASE_MS } from "@/constants/motion.constants";

type ToastVariant = "success" | "error" | "warning" | "info";

interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
  isLeaving: boolean;
}

interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TOAST_DURATION_MS = 4000;
const MAX_VISIBLE_TOASTS = 3;

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  // Plays the exit animation, then removes the toast
  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, isLeaving: true } : t)));
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), EXIT_BASE_MS);
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastVariant = "info") => {
      // Every save/delete/error already reports through a toast — one place for haptics
      hapticFeedback(variant);
      const id = crypto.randomUUID();
      setToasts((prev) => [...prev, { id, message, variant, isLeaving: false }].slice(-MAX_VISIBLE_TOASTS));
      setTimeout(() => removeToast(id), TOAST_DURATION_MS);
    },
    [removeToast]
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {/* Below the header, clear of the floating action button: top-center on mobile, top-right on desktop */}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 top-[calc(4rem+env(safe-area-inset-top))] z-[70] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:items-end"
      >
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            variant={toast.variant}
            isLeaving={toast.isLeaving}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
