"use client";

import { useRef, useEffect, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { counters } from "@/lib/content";
import { cn } from "@/lib/utils";

interface CounterItemProps {
  value: string;
  label: string;
  delay: number;
  className?: string;
}

function CounterItem({ value, label, delay, className }: CounterItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();
  const [displayValue, setDisplayValue] = useState("0");

  // Parse value to extract numeric part and suffix
  const match = value.match(/^([\d,]+)(.*)$/);
  const numericPart = match ? parseInt(match[1].replace(/,/g, ""), 10) : 0;
  const suffix = match ? match[2] : "";

  useEffect(() => {
    if (!isInView) return;

    if (prefersReduced) {
      setDisplayValue(value);
      return;
    }

    const duration = 1800;
    const startTime = performance.now() + delay;
    let animFrame: number;

    const tick = (now: number) => {
      if (now < startTime) {
        animFrame = requestAnimationFrame(tick);
        return;
      }

      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOut curve
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(numericPart * eased);
      setDisplayValue(`${current.toLocaleString()}${suffix}`);

      if (progress < 1) {
        animFrame = requestAnimationFrame(tick);
      } else {
        setDisplayValue(value);
      }
    };

    animFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrame);
  }, [isInView, prefersReduced, value, numericPart, suffix, delay]);

  return (
    <div ref={ref} className={cn("flex flex-col items-center text-center", className)}>
      <span
        className="font-display font-[800] text-4xl lg:text-5xl text-[var(--color-accent)] leading-none tracking-[-0.03em]"
        aria-live="polite"
        aria-label={`${value} ${label}`}
      >
        {displayValue}
      </span>
      <span className="mt-[var(--space-2)] text-sm font-medium text-[var(--color-dark-text-muted)] leading-tight max-w-[120px]">
        {label}
      </span>
    </div>
  );
}

interface CounterClusterProps {
  className?: string;
}

export function CounterCluster({ className }: CounterClusterProps) {
  const items = [
    { ...counters.projects, delay: 0 },
    { ...counters.years, delay: 120 },
    { ...counters.satisfaction, delay: 240 },
    { ...counters.response, delay: 360 },
  ];

  return (
    <div
      aria-label="Business proof counters"
      className={cn(
        "grid grid-cols-2 gap-[var(--space-8)] lg:grid-cols-4",
        className
      )}
    >
      {items.map((item) => (
        <CounterItem
          key={item.label}
          value={item.value}
          label={item.label}
          delay={item.delay}
        />
      ))}
    </div>
  );
}
