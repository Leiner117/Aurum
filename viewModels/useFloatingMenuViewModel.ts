"use client";

import { hapticTap } from "@/lib/native/haptics";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { isNavItemActive } from "@/constants/navigation.constants";
import { DRAG_START_THRESHOLD_PX } from "@/constants/motion.constants";
import type { PointerEvent as ReactPointerEvent, RefObject } from "react";

const BUTTON_SIZE = 48;
const EDGE_MARGIN = 8;

interface Position {
  bottom: number;
  right: number;
}

interface DragState {
  startX: number;
  startY: number;
  startRight: number;
  startBottom: number;
  moved: boolean;
  next: Position;
  frame: number;
}

export interface FloatingMenuViewModelReturn {
  isOpen: boolean;
  pos: Position;
  isDragging: boolean;
  containerRef: RefObject<HTMLDivElement | null>;
  close: () => void;
  isActive: (href: string) => boolean;
  handlePointerDown: (e: ReactPointerEvent<HTMLButtonElement>) => void;
  handlePointerMove: (e: ReactPointerEvent<HTMLButtonElement>) => void;
  handlePointerUp: (e: ReactPointerEvent<HTMLButtonElement>) => void;
}

export const useFloatingMenuViewModel = (): FloatingMenuViewModelReturn => {
  const [isOpen, setIsOpen] = useState(false);
  const [pos, setPos] = useState<Position>({ bottom: 24, right: 24 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef<DragState | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // The committed position now holds the drag offset — drop the temporary transform before paint
  useLayoutEffect(() => {
    if (containerRef.current) containerRef.current.style.transform = "";
  }, [pos]);

  const toggle = () => {
    hapticTap();
    setIsOpen((prev) => !prev);
  };
  const close = () => setIsOpen(false);

  const isActive = (href: string) => isNavItemActive(pathname, href);

  const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startRight: pos.right,
      startBottom: pos.bottom,
      moved: false,
      next: pos,
      frame: 0,
    };
    setIsDragging(true);
  };

  // Follows the finger with a GPU transform, batched per animation frame (no React renders)
  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.abs(dx) > DRAG_START_THRESHOLD_PX || Math.abs(dy) > DRAG_START_THRESHOLD_PX) {
      drag.moved = true;
    }
    if (!drag.moved) return;
    const maxRight = window.innerWidth - BUTTON_SIZE - EDGE_MARGIN;
    const maxBottom = window.innerHeight - BUTTON_SIZE - EDGE_MARGIN;
    drag.next = {
      right: Math.max(EDGE_MARGIN, Math.min(maxRight, drag.startRight - dx)),
      bottom: Math.max(EDGE_MARGIN, Math.min(maxBottom, drag.startBottom + dy)),
    };
    if (drag.frame) return;
    drag.frame = requestAnimationFrame(() => {
      drag.frame = 0;
      const el = containerRef.current;
      if (!el) return;
      const tx = drag.startRight - drag.next.right;
      const ty = drag.startBottom - drag.next.bottom;
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;
    });
  };

  const handlePointerUp = () => {
    const drag = dragRef.current;
    if (!drag) return;
    if (drag.frame) cancelAnimationFrame(drag.frame);
    dragRef.current = null;
    setIsDragging(false);
    if (drag.moved) setPos(drag.next);
    else toggle();
  };

  return {
    isOpen,
    pos,
    isDragging,
    containerRef,
    close,
    isActive,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
  };
};
