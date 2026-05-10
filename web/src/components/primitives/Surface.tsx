import { cn } from "@/lib/utils";
import { type HTMLAttributes, type ElementType } from "react";

interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  variant?: "default" | "dark" | "accent" | "inset" | "card";
}

const variants: Record<string, string> = {
  default: "bg-[var(--color-background)]",
  dark: "bg-[var(--color-dark-bg)] text-[var(--color-dark-text)]",
  accent: "bg-[var(--color-accent)] text-[var(--color-accent-foreground)]",
  inset: "bg-[var(--color-inset)]",
  card: "bg-[var(--color-card)] text-[var(--color-card-foreground)]",
};

/** Surface — semantic background container */
export function Surface({
  as: Tag = "div",
  variant = "default",
  className,
  children,
  ...props
}: SurfaceProps) {
  return (
    <Tag className={cn(variants[variant], className)} {...props}>
      {children}
    </Tag>
  );
}
