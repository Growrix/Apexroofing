import Link from "next/link";
import { notFound as notFoundContent } from "@/lib/content";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="flex min-h-screen flex-col items-center justify-center text-center px-[var(--space-6)]"
      aria-labelledby="not-found-heading"
    >
      <p className="text-overline mb-[var(--space-4)]">404</p>
      <h1
        id="not-found-heading"
        className="font-display font-[800] text-[var(--color-text)] tracking-[-0.03em] mb-[var(--space-4)]"
        style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
      >
        {notFoundContent.heading}
      </h1>
      <p className="text-[var(--color-text-muted)] text-lg mb-[var(--space-8)] max-w-[40ch]">
        {notFoundContent.subhead}
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)] font-semibold transition-all hover:bg-[var(--color-accent-hover)] hover:-translate-y-[2px] focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
      >
        {notFoundContent.cta}
      </Link>
    </main>
  );
}
