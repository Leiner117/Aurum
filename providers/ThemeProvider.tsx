"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { prefersReducedMotion } from "@/lib/ui/use-reduced-motion";

type Theme = "light" | "dark" | "system";

interface ThemeContextValue {
  theme: Theme;
  resolvedTheme: "light" | "dark";
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

// Also read by the inline script in app/layout.tsx — keep both in sync
const STORAGE_KEY = "finance-app-theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";

const readStoredTheme = (): Theme => {
  if (typeof window === "undefined") return "system";
  try {
    return (localStorage.getItem(STORAGE_KEY) as Theme | null) ?? "system";
  } catch {
    return "system";
  }
};

const resolve = (t: Theme): "light" | "dark" =>
  t === "system" ? (window.matchMedia(DARK_QUERY).matches ? "dark" : "light") : t;

const applyToDocument = (resolved: "light" | "dark") => {
  document.documentElement.classList.toggle("dark", resolved === "dark");
};

type DocumentWithVT = Document & { startViewTransition?: (cb: () => void) => unknown };

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  // Children render client-side only (behind PersistGate), so reading storage here is safe
  const [theme, setThemeState] = useState<Theme>(readStoredTheme);
  const [resolvedTheme, setResolvedTheme] = useState<"light" | "dark">(() =>
    typeof window === "undefined" ? "light" : resolve(readStoredTheme())
  );

  useEffect(() => {
    const mql = window.matchMedia(DARK_QUERY);
    const sync = () => {
      const resolved = resolve(theme);
      setResolvedTheme(resolved);
      applyToDocument(resolved);
    };
    sync();
    if (theme !== "system") return;
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, [theme]);

  const setTheme = useCallback((newTheme: Theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, newTheme);
    } catch {
      // storage unavailable — theme still applies for this session
    }
    const commit = () => {
      applyToDocument(resolve(newTheme));
      setThemeState(newTheme);
    };
    const doc = document as DocumentWithVT;
    if (doc.startViewTransition && !prefersReducedMotion()) doc.startViewTransition(commit);
    else commit();
  }, []);

  const value = useMemo(() => ({ theme, resolvedTheme, setTheme }), [theme, resolvedTheme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
