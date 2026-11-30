"use client";

import { useSyncExternalStore } from "react";

// Subscribes to a CSS media query. `serverValue` is used before hydration.
export const useMediaQuery = (query: string, serverValue = false): boolean =>
  useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue
  );
