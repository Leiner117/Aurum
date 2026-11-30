import { cn } from "@/lib/utils";
import { type InputHTMLAttributes, forwardRef } from "react";
import {
  FIELD_BASE_CLASSES,
  FIELD_ERROR_CLASSES,
  FIELD_ERROR_TEXT_CLASSES,
  FIELD_HINT_CLASSES,
  FIELD_LABEL_CLASSES,
} from "./field.styles";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className={FIELD_LABEL_CLASSES}>
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          className={cn(FIELD_BASE_CLASSES, error && FIELD_ERROR_CLASSES, className)}
          {...props}
        />
        {error && <p className={FIELD_ERROR_TEXT_CLASSES}>{error}</p>}
        {hint && !error && <p className={FIELD_HINT_CLASSES}>{hint}</p>}
      </div>
    );
  }
);

Input.displayName = "Input";
