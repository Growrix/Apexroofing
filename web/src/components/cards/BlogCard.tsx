import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

interface BlogCardProps {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  imageSrc: string;
  imageAlt: string;
  className?: string;
}

export function BlogCard({
  slug,
  title,
  excerpt,
  date,
  readTime,
  category,
  imageSrc,
  imageAlt,
  className,
}: BlogCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col rounded-[var(--radius-card)] overflow-hidden",
        "bg-[var(--color-card)] border border-[var(--color-border)]",
        "shadow-[var(--shadow-sm)] transition-all duration-200",
        "hover:-translate-y-1 hover:shadow-[var(--shadow-md)]",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute top-[var(--space-3)] left-[var(--space-3)]">
          <span className="trust-chip text-xs">{category}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-[var(--space-6)]">
        <div className="flex items-center gap-[var(--space-3)] mb-[var(--space-3)]">
          <time dateTime={date} className="text-xs text-[var(--color-text-muted)]">
            {new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
          </time>
          <span aria-hidden="true" className="text-[var(--color-border)]">·</span>
          <span className="flex items-center gap-[var(--space-1)] text-xs text-[var(--color-text-muted)]">
            <Clock size={12} strokeWidth={1.5} aria-hidden="true" />
            {readTime}
          </span>
        </div>

        <h3 className="font-display font-bold text-base text-[var(--color-text)] mb-[var(--space-2)] leading-snug">
          {title}
        </h3>
        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed flex-1 mb-[var(--space-4)]">
          {excerpt}
        </p>

        <Link
          href={`/blog/${slug}`}
          className={cn(
            "flex items-center gap-[var(--space-1)] text-sm font-semibold text-[var(--color-accent)]",
            "transition-colors hover:text-[var(--color-accent-hover)]",
            "focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 rounded-[var(--radius-sm)]"
          )}
          aria-label={`Read ${title}`}
        >
          Read article
          <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}
