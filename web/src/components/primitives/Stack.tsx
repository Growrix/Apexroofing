import { cn } from "@/lib/utils";
import { type HTMLAttributes, type ElementType } from "react";

interface StackProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  gap?: string;
}

/** Stack — vertical flex layout with configurable gap */
export function Stack({ as: Tag = "div", gap, className, style, children, ...props }: StackProps) {
  return (
    <Tag
      className={cn("flex flex-col", className)}
      style={{ gap: gap ?? undefined, ...style }}
      {...props}
    >
      {children}
    </Tag>
  );
}
