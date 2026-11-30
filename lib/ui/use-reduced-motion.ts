"use client";

import { MQ_REDUCED_MOTION } from "@/constants/motion.constants";
import { useMediaQuery } from "./use-media-query";

export const useReducedMotion = (): boolean => useMediaQuery(MQ_REDUCED_MOTION);

export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" && window.matchMedia(MQ_REDUCED_MOTION).matches;
