import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

interface FrameProps extends HTMLAttributes<HTMLDivElement> {
  width?: string;
  maxWidth?: string;
  padding?: string;
}

/** Frame — constrained container with optional padding */
export function Frame({ width, maxWidth, padding, className, style, children, ...props }: FrameProps) {
  return (
    <div
      className={cn("container-x", className)}
      style={{
        width: width ?? undefined,
        maxWidth: maxWidth ?? undefined,
        padding: padding ?? undefined,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
