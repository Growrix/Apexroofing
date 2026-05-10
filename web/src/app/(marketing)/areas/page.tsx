import type { Metadata } from "next";
import Link from "next/link";
import { areas, seo, brand } from "@/lib/content";
import { Reveal } from "@/components/primitives/Reveal";
import { MapPin, ArrowRight, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: seo.areas_title,
  description: seo.areas_description,
};

export default function AreasPage() {
  return (
    <>
      {/* Hero */}
      <section
        aria-label="Service areas hero"
        className="bg-[var(--color-dark-bg)] pt-24 lg:pt-32"
      >
        <div className="container-x py-[var(--space-16)] flex flex-col gap-[var(--space-6)] max-w-[56ch]">
          <Reveal>
            <p className="text-overline text-[var(--color-accent)]">{areas.page.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1
              className="font-display font-[800] text-white tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: "clamp(32px, 5vw, 56px)" }}
            >
              {areas.page.heading}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-[var(--color-dark-text-muted)] text-lg leading-relaxed">
              {areas.page.subhead}
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="flex flex-wrap gap-[var(--space-3)]">
              <Link
                href="/quote"
                className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-3)] rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)] font-semibold transition-all hover:bg-[var(--color-accent-hover)] hover:-translate-y-[2px] focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
              >
                Check My Area
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Cities grid */}
      <section aria-labelledby="cities-heading" className="section-y bg-[var(--color-background)]">
        <div className="container-x">
          <Reveal className="mb-[var(--space-10)]">
            <h2 id="cities-heading" className="font-display font-bold text-2xl text-[var(--color-text)] tracking-[-0.02em]">
              {areas.page.cities_heading}
            </h2>
            <p className="text-[var(--color-text-muted)] mt-[var(--space-2)]">
              {areas.page.cities_subhead}
            </p>
          </Reveal>

          <Reveal>
            <ul
              className="grid grid-cols-2 gap-[var(--space-3)] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
              role="list"
              aria-label="Cities we serve"
            >
              {areas.cities.map((city) => (
                <li key={city}>
                  <Link
                    href={`/quote?area=${encodeURIComponent(city)}`}
                    className="flex items-center gap-[var(--space-2)] px-[var(--space-3)] py-[var(--space-3)] rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface)] text-sm text-[var(--color-text)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
                  >
                    <MapPin size={14} strokeWidth={1.5} aria-hidden="true" className="shrink-0 text-[var(--color-accent)]" />
                    {city}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Coverage note */}
      <section aria-labelledby="coverage-heading" className="section-y bg-[var(--color-inset)]">
        <div className="container-x text-center max-w-[56ch] mx-auto">
          <Reveal>
            <h2 id="coverage-heading" className="font-display font-bold text-2xl text-[var(--color-text)] tracking-[-0.02em] mb-[var(--space-4)]">
              {areas.page.coverage_heading}
            </h2>
            <p className="text-[var(--color-text-muted)] leading-relaxed mb-[var(--space-8)]">
              {areas.page.coverage_body}
            </p>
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
