"use client";

import { useRef, type PointerEvent as ReactPointerEvent, type RefObject } from "react";
import {
  DRAG_START_THRESHOLD_PX,
  SHEET_DISMISS_DISTANCE_PX,
  SHEET_DISMISS_VELOCITY,
} from "@/constants/motion.constants";

interface DragState {
  startY: number;
  startTime: number;
  dy: number;
}

export interface SheetDragHandlers {
  onPointerDown: (e: ReactPointerEvent<HTMLElement>) => void;
  onPointerMove: (e: ReactPointerEvent<HTMLElement>) => void;
  onPointerUp: (e: ReactPointerEvent<HTMLElement>) => void;
  onPointerCancel: (e: ReactPointerEvent<HTMLElement>) => void;
}

// Drag-down-to-dismiss for bottom sheets. Moves the sheet with transform (no React re-renders)
// and calls `onDismiss` when dragged far or fast enough; otherwise springs back.
export const useSheetDrag = (
  sheetRef: RefObject<HTMLElement | null>,
  onDismiss: () => void
): SheetDragHandlers => {
  const drag = useRef<DragState | null>(null);

  const reset = (el: HTMLElement) => {
    el.style.transition = "transform 260ms cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = "";
  };

  const onPointerDown = (e: ReactPointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = { startY: e.clientY, startTime: performance.now(), dy: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLElement>) => {
    const el = sheetRef.current;
    if (!drag.current || !el) return;
    const dy = Math.max(0, e.clientY - drag.current.startY);
    drag.current.dy = dy;
    if (dy < DRAG_START_THRESHOLD_PX) return;
    el.style.transition = "none";
    el.style.transform = `translateY(${dy}px)`;
  };

  const onPointerUp = () => {
    const el = sheetRef.current;
    const state = drag.current;
    drag.current = null;
    if (!el || !state) return;
    const velocity = state.dy / Math.max(1, performance.now() - state.startTime);
    if (state.dy > SHEET_DISMISS_DISTANCE_PX || (state.dy > 24 && velocity > SHEET_DISMISS_VELOCITY)) {
      el.style.transition = "transform 200ms cubic-bezier(0.4, 0, 1, 1)";
      el.style.transform = "translateY(100%)";
      onDismiss();
    } else {
      reset(el);
    }
  };

  return { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp };
};
