// Shared look for text-like form controls (Input, Select, textareas in forms)
export const FIELD_BASE_CLASSES = [
  "h-11 sm:h-10 w-full rounded-[var(--radius-control)] border px-3 text-sm",
  "bg-[var(--color-surface)] text-[var(--color-foreground)]",
  "border-[var(--color-border)] placeholder:text-[var(--color-muted-foreground)]",
  "transition-[border-color,box-shadow,background-color] duration-150 ease-out-soft",
  "hover:border-[var(--color-border-strong)]",
  "focus:outline-none focus:border-[var(--color-gold-500)] focus:ring-4 focus:ring-[var(--color-primary-soft)]",
  "disabled:opacity-50 disabled:cursor-not-allowed",
].join(" ");

export const FIELD_ERROR_CLASSES =
  "border-[var(--color-danger)] hover:border-[var(--color-danger)] focus:border-[var(--color-danger)] focus:ring-[var(--color-danger-soft)]";

export const FIELD_LABEL_CLASSES = "text-sm font-medium text-[var(--color-foreground)]";

export const FIELD_ERROR_TEXT_CLASSES = "animate-fade-in text-xs text-[var(--color-danger)]";

export const FIELD_HINT_CLASSES = "text-xs text-[var(--color-muted-foreground)]";
