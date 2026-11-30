"use client";

import { useEffect, useState } from "react";
import { SCROLL_ROOT_ID } from "@/constants/layout.constants";

// True once the app scroll container (<main>) has scrolled past `threshold` px.
// Only re-renders when the boolean flips, not on every scroll event.
export const useScrolled = (threshold = 4): boolean => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const el = document.getElementById(SCROLL_ROOT_ID);
    if (!el) return;
    const onScroll = () => setScrolled(el.scrollTop > threshold);
    onScroll();
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [threshold]);

  return scrolled;
};
