import type { Metadata } from "next";
import Link from "next/link";
import { faq, seo } from "@/lib/content";
import { Reveal } from "@/components/primitives/Reveal";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: seo.faq_title,
  description: seo.faq_description,
};

export default function FaqPage() {
  return (
    <>
      {/* Hero */}
      <section
        aria-label="FAQ hero"
        className="bg-[var(--color-background)] pt-24 lg:pt-32"
      >
        <div className="container-x py-[var(--space-16)] text-center max-w-[52ch] mx-auto flex flex-col gap-[var(--space-6)]">
          <Reveal>
            <p className="text-overline">{faq.page.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1
              className="font-display font-[800] text-[var(--color-text)] tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
            >
              {faq.page.heading}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-[var(--color-text-muted)] text-lg leading-relaxed">
              {faq.page.subhead}
            </p>
          </Reveal>
        </div>
      </section>

      {/* FAQ accordion */}
      <section aria-labelledby="faq-questions-heading" className="section-y bg-[var(--color-inset)]">
        <div className="container-x max-w-[780px] mx-auto">
          <h2 id="faq-questions-heading" className="sr-only">Frequently asked questions</h2>
          <Reveal>
            <FaqAccordion items={faq.items} />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="faq-cta-heading" className="section-y bg-[var(--color-background)]">
        <div className="container-x text-center max-w-[48ch] mx-auto">
          <Reveal>
            <h2 id="faq-cta-heading" className="font-display font-bold text-2xl text-[var(--color-text)] tracking-[-0.02em] mb-[var(--space-4)]">
              Still have questions?
            </h2>
            <p className="text-[var(--color-text-muted)] mb-[var(--space-6)]">
              Our team is ready to answer any specific questions about your roof.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-[var(--space-3)]">
              <Link
                href="/contact"
                className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-3)] rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)] font-semibold transition-all hover:bg-[var(--color-accent-hover)] hover:-translate-y-[2px] focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
              >
                Contact Us
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <Link
                href="/quote"
                className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-3)] rounded-[var(--radius-md)] border border-[var(--color-border)] text-[var(--color-text)] font-semibold hover:bg-[var(--color-inset)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
              >
                Get Free Quote
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
