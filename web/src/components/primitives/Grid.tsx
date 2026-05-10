import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

interface GridProps extends HTMLAttributes<HTMLDivElement> {
  cols?: number | string;
  gap?: string;
  minColWidth?: string;
}

/** Grid — CSS grid layout with configurable columns */
export function Grid({ cols, gap, minColWidth, className, style, children, ...props }: GridProps) {
  const gridStyle: React.CSSProperties = {
    display: "grid",
    gap: gap ?? undefined,
    ...(minColWidth
      ? { gridTemplateColumns: `repeat(auto-fill, minmax(${minColWidth}, 1fr))` }
      : typeof cols === "number"
      ? { gridTemplateColumns: `repeat(${cols}, 1fr)` }
      : typeof cols === "string"
      ? { gridTemplateColumns: cols }
      : {}),
    ...style,
  };

  return (
    <div className={cn(className)} style={gridStyle} {...props}>
      {children}
    </div>
  );
}
