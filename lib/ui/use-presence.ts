"use client";

import { useEffect, useState } from "react";

type PresenceState = "closed" | "open" | "exiting";

export interface PresenceReturn {
  isMounted: boolean;
  isExiting: boolean;
}

// Keeps an element mounted for `exitMs` after it closes so it can play an exit animation
export const usePresence = (isOpen: boolean, exitMs: number): PresenceReturn => {
  const [state, setState] = useState<PresenceState>(isOpen ? "open" : "closed");

  useEffect(() => {
    if (isOpen) {
      setState("open");
      return;
    }
    setState((prev) => (prev === "closed" ? "closed" : "exiting"));
    const timer = setTimeout(() => setState("closed"), exitMs);
    return () => clearTimeout(timer);
  }, [isOpen, exitMs]);

  return { isMounted: isOpen || state !== "closed", isExiting: !isOpen && state !== "closed" };
};
