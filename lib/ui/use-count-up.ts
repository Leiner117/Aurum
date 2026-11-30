"use client";

import { useEffect, useRef, useState } from "react";
import { COUNT_UP_MS } from "@/constants/motion.constants";
import { prefersReducedMotion } from "./use-reduced-motion";

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

// Animates from the previous value to `target` with requestAnimationFrame
export const useCountUp = (target: number, durationMs = COUNT_UP_MS): number => {
  const [value, setValue] = useState(target);
  const fromRef = useRef(target);

  useEffect(() => {
    const from = fromRef.current;
    fromRef.current = target;
    if (from === target || prefersReducedMotion()) {
      setValue(target);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      setValue(from + (target - from) * easeOutCubic(t));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, durationMs]);

  return value;
};
