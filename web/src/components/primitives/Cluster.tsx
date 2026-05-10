import { cn } from "@/lib/utils";
import { type HTMLAttributes, type ElementType } from "react";

interface ClusterProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  gap?: string;
  align?: string;
  justify?: string;
  wrap?: boolean;
}

/** Cluster — horizontal flex layout, wrapping by default */
export function Cluster({
  as: Tag = "div",
  gap,
  align = "center",
  justify,
  wrap = true,
  className,
  style,
  children,
  ...props
}: ClusterProps) {
  return (
    <Tag
      className={cn("flex", wrap && "flex-wrap", className)}
      style={{
        gap: gap ?? undefined,
        alignItems: align,
        justifyContent: justify ?? undefined,
        ...style,
      }}
      {...props}
    >
      {children}
    </Tag>
  );
}
