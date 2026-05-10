import type { Metadata } from "next";
import Link from "next/link";
import { reviews, seo, brand, home } from "@/lib/content";
import { Reveal } from "@/components/primitives/Reveal";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { Star, ArrowRight, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: seo.reviews_title,
  description: seo.reviews_description,
};

export default function ReviewsPage() {
  return (
    <>
      {/* Hero */}
      <section
        aria-label="Reviews page hero"
        className="bg-[var(--color-dark-bg)] pt-24 lg:pt-32"
      >
        <div className="container-x py-[var(--space-16)] flex flex-col gap-[var(--space-6)] max-w-[56ch]">
          <Reveal>
            <p className="text-overline text-[var(--color-accent)]">{reviews.page.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1
              className="font-display font-[800] text-white tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
            >
              {reviews.page.heading}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-[var(--color-dark-text-muted)] text-lg leading-relaxed">
              {reviews.page.subhead}
            </p>
          </Reveal>

          {/* Aggregate rating */}
          <Reveal delay={0.18}>
            <div
              className="inline-flex items-center gap-[var(--space-3)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-card)] bg-[var(--color-dark-surface)] border border-[var(--color-dark-border)]"
              aria-label={reviews.aggregate.aria}
            >
              <div className="flex items-center gap-[var(--space-1)]" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={20} strokeWidth={0} fill="currentColor" className="text-[var(--color-accent)]" />
                ))}
              </div>
              <div>
                <span className="font-display font-bold text-2xl text-white">{reviews.aggregate.rating}</span>
                <p className="text-xs text-[var(--color-dark-text-muted)]">{reviews.aggregate.count_label}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Reviews grid */}
      <section aria-labelledby="reviews-list-heading" className="section-y bg-[var(--color-background)]">
        <div className="container-x">
          <h2 id="reviews-list-heading" className="sr-only">Customer reviews</h2>
          <div className="grid grid-cols-1 gap-[var(--space-6)] md:grid-cols-2 lg:grid-cols-3">
            {reviews.items.map((review, i) => (
              <Reveal key={review.id} delay={i * 0.05}>
                <TestimonialCard
                  author={review.author}
                  location={review.location}
                  rating={review.rating}
                  date={review.date}
                  text={review.text}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="reviews-cta-heading" className="section-y bg-[var(--color-inset)]">
        <div className="container-x text-center max-w-[48ch] mx-auto">
          <Reveal>
            <h2 id="reviews-cta-heading" className="font-display font-bold text-3xl text-[var(--color-text)] tracking-[-0.02em] mb-[var(--space-4)]">
              {home.cta_band.heading}
            </h2>
            <p className="text-[var(--color-text-muted)] mb-[var(--space-8)]">{home.cta_band.subhead}</p>
            <div className="flex flex-wrap items-center justify-center gap-[var(--space-3)]">
              <Link
                href="/quote"
                className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)] font-semibold transition-all hover:bg-[var(--color-accent-hover)] hover:-translate-y-[2px] focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
              >
                Get Free Quote
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href={brand.phone_uri}
                className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-md)] border border-[var(--color-border)] text-[var(--color-text)] font-semibold hover:bg-[var(--color-surface)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
              >
                <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                {brand.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
