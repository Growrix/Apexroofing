import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  slug: string;
  eyebrow: string;
  heading: string;
  summary: string;
  startsAt: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
  className?: string;
}

export function ServiceCard({
  eyebrow,
  heading,
  summary,
  startsAt,
  imageSrc,
  imageAlt,
  href,
  className,
}: ServiceCardProps) {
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
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-[var(--space-6)]">
        <p className="text-overline mb-[var(--space-2)]">{eyebrow}</p>
        <h3 className="font-display font-bold text-lg text-[var(--color-text)] mb-[var(--space-3)] leading-tight">
          {heading}
        </h3>
        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed flex-1 mb-[var(--space-4)]">
          {summary}
        </p>
        <div className="flex items-center justify-between pt-[var(--space-3)] border-t border-[var(--color-border)]">
          <span className="text-xs font-medium text-[var(--color-text-muted)]">{startsAt}</span>
          <Link
            href={href}
            className={cn(
              "flex items-center gap-[var(--space-1)] text-sm font-semibold text-[var(--color-accent)]",
              "transition-colors hover:text-[var(--color-accent-hover)]",
              "focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 rounded-[var(--radius-sm)]"
            )}
            aria-label={`Learn more about ${heading}`}
          >
            Learn more
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  );
}
