// Motion timings shared by JS-driven animations. CSS keyframes live in app/globals.css.
export const MOTION_FAST_MS = 120;
export const MOTION_BASE_MS = 200;
export const MOTION_SLOW_MS = 320;

// Exit animations run a bit faster than enter animations
export const EXIT_FAST_MS = 150;
export const EXIT_BASE_MS = 180;
export const EXIT_SLOW_MS = 220;

export const EASE_OUT_SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";
export const EASE_SPRING = "cubic-bezier(0.34, 1.56, 0.64, 1)";

// Gestures
export const SHEET_DISMISS_DISTANCE_PX = 110;
export const SHEET_DISMISS_VELOCITY = 0.6; // px per ms
export const TOAST_SWIPE_DISMISS_PX = 80;
export const DRAG_START_THRESHOLD_PX = 4;

// Number count-up
export const COUNT_UP_MS = 450;

// List entrance stagger (first render only)
export const STAGGER_STEP_MS = 40;
export const STAGGER_MAX_ITEMS = 8;

// Background refresh indicator appears only if refresh takes longer than this
export const REFRESH_INDICATOR_DELAY_MS = 300;

// Media queries
export const MQ_DESKTOP = "(min-width: 640px)";
export const MQ_REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
