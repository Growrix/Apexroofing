"use client";

import { useReducedMotion, motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { theme as themeContent } from "@/lib/content";
import { cn } from "@/lib/utils";

interface ThemeSwitcherProps {
  className?: string;
}

export function ThemeSwitcher({ className }: ThemeSwitcherProps) {
  const { theme, toggleTheme } = useTheme();
  const prefersReduced = useReducedMotion();

  const label =
    theme === "dark"
      ? themeContent.switcher.switch_to_light
      : themeContent.switcher.switch_to_dark;

  return (
    <motion.button
      type="button"
      aria-label={label}
      aria-pressed={theme === "dark"}
      onClick={toggleTheme}
      className={cn(
        "flex h-9 w-9 items-center justify-center rounded-[var(--radius-md)] transition-colors",
        "text-[var(--color-text-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-inset)]",
        "focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2",
        className
      )}
      whileTap={prefersReduced ? undefined : { scale: 0.94 }}
    >
      {theme === "dark" ? (
        <Sun size={20} strokeWidth={1.5} aria-hidden="true" />
      ) : (
        <Moon size={20} strokeWidth={1.5} aria-hidden="true" />
      )}
    </motion.button>
  );
}
