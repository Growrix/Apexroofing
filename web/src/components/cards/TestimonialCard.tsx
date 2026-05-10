import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface TestimonialCardProps {
  author: string;
  location: string;
  rating: number;
  date: string;
  text: string;
  className?: string;
}

export function TestimonialCard({
  author,
  location,
  rating,
  date,
  text,
  className,
}: TestimonialCardProps) {
  return (
    <article
      className={cn(
        "flex flex-col gap-[var(--space-4)] p-[var(--space-6)] rounded-[var(--radius-card)]",
        "bg-[var(--color-card)] border border-[var(--color-border)] shadow-[var(--shadow-sm)]",
        "transition-shadow duration-200 hover:shadow-[var(--shadow-md)]",
        className
      )}
    >
      {/* Stars */}
      <div
        aria-label={`${rating} out of 5 stars`}
        className="flex items-center gap-[2px]"
      >
        {Array.from({ length: rating }).map((_, i) => (
          <Star
            key={i}
            size={16}
            strokeWidth={0}
            fill="currentColor"
            aria-hidden="true"
            className="text-[var(--color-accent)]"
          />
        ))}
      </div>

      {/* Review text */}
      <blockquote>
        <p className="text-sm text-[var(--color-text)] leading-relaxed">&ldquo;{text}&rdquo;</p>
      </blockquote>

      {/* Author */}
      <footer className="flex items-center justify-between mt-auto pt-[var(--space-3)] border-t border-[var(--color-border)]">
        <div>
          <cite className="text-sm font-semibold text-[var(--color-text)] not-italic">{author}</cite>
          <p className="text-xs text-[var(--color-text-muted)]">{location}</p>
        </div>
        <time className="text-xs text-[var(--color-text-muted)]">{date}</time>
      </footer>
    </article>
  );
}
