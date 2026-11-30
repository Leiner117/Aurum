"use client";

import { useTheme } from "@/providers/ThemeProvider";
import { Sun, Moon, Monitor, Bell } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import { useScrolled } from "@/lib/ui/use-scrolled";
import { cn } from "@/lib/utils";
import { MobileNav } from "./MobileNav";

const THEME_CYCLE: Record<string, "light" | "dark" | "system"> = {
  light: "dark",
  dark: "system",
  system: "light",
};

export const Header = () => {
  const { theme, setTheme } = useTheme();
  const scrolled = useScrolled();

  const ThemeIcon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;

  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-[calc(3.5rem+env(safe-area-inset-top))] items-center justify-between px-4 pt-[env(safe-area-inset-top)] lg:px-6",
        "border-b bg-[var(--color-surface)] transition-[border-color,box-shadow] duration-200",
        "lg:bg-[color-mix(in_srgb,var(--color-surface)_85%,transparent)] lg:backdrop-blur-md",
        scrolled ? "border-[var(--color-border)] shadow-e1" : "border-transparent lg:border-[var(--color-border)]"
      )}
    >
      {/* Mobile nav trigger */}
      <MobileNav />

      {/* Spacer for desktop */}
      <div className="hidden lg:block" />

      {/* Actions */}
      <div className="flex items-center gap-1">
        <IconButton label="Toggle theme" onClick={() => setTheme(THEME_CYCLE[theme])}>
          <ThemeIcon key={theme} className="h-4 w-4 animate-scale-in text-[var(--color-foreground)]" />
        </IconButton>
        <IconButton label="Notifications">
          <Bell className="h-4 w-4 text-[var(--color-foreground)]" />
        </IconButton>
      </div>
    </header>
  );
};
