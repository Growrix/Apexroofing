"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Wrench, FileText, BookOpen, Phone } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Home", href: "/", icon: Home, exact: true },
  { label: "Services", href: "/services", icon: Wrench, exact: false },
  { label: "Get Quote", href: "/quote", icon: FileText, exact: true },
  { label: "Blog", href: "/blog", icon: BookOpen, exact: false },
  { label: "Contact", href: "/contact", icon: Phone, exact: true },
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className={cn(
        "fixed bottom-0 left-0 right-0 lg:hidden z-[var(--z-nav)]",
        "bg-[var(--color-surface)] border-t border-[var(--color-border)]",
        "shadow-[var(--shadow-lg)]",
        "pb-[env(safe-area-inset-bottom)]"
      )}
      style={{ height: "calc(var(--mobile-nav-height) + env(safe-area-inset-bottom))" }}
    >
      <div className="flex items-stretch h-[var(--mobile-nav-height)]">
        {tabs.map(({ label, href, icon: Icon, exact }) => {
          const isActive = exact ? pathname === href : pathname.startsWith(href);

          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex flex-1 flex-col items-center justify-center gap-[3px] transition-colors",
                "focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-[-2px]",
                isActive
                  ? "text-[var(--color-accent)]"
                  : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              )}
            >
              <motion.span
                animate={isActive && !prefersReduced ? { scale: [1, 1.15, 1] } : {}}
                transition={{ duration: 0.2, ease: [0, 0, 0.2, 1] }}
                aria-hidden="true"
              >
                <Icon size={22} strokeWidth={1.5} />
              </motion.span>
              <span className="text-[10px] font-medium leading-none">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
