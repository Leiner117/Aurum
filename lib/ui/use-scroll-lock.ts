"use client";

import { useEffect } from "react";
import { SCROLL_ROOT_ID } from "@/constants/layout.constants";

let lockCount = 0;

// Locks the app's scroll container (<main>) — and body as fallback — while `active`
export const useScrollLock = (active: boolean): void => {
  useEffect(() => {
    if (!active) return;
    const targets = [document.getElementById(SCROLL_ROOT_ID), document.body].filter(
      (el): el is HTMLElement => el !== null
    );
    lockCount += 1;
    targets.forEach((el) => (el.style.overflow = "hidden"));
    return () => {
      lockCount -= 1;
      if (lockCount === 0) targets.forEach((el) => (el.style.overflow = ""));
    };
  }, [active]);
};
