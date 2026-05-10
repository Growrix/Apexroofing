import type { Metadata } from "next";
import { QuoteFormWidget } from "@/components/ui/QuoteFormWidget";
import { seo, brand } from "@/lib/content";
import { Reveal } from "@/components/primitives/Reveal";
import { TrustBadgeCluster } from "@/components/ui/TrustBadgeCluster";
import { Phone, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: seo.quote_title,
  description: seo.quote_description,
};

export default function QuotePage() {
  return (
    <>
      <section
        aria-labelledby="quote-page-heading"
        className="bg-[var(--color-background)] pt-24 lg:pt-32"
      >
        <div className="container-x py-[var(--space-16)]">
          <div className="grid grid-cols-1 gap-[var(--space-12)] lg:grid-cols-2 lg:items-start">
            {/* Left — hero text */}
            <div className="flex flex-col gap-[var(--space-6)]">
              <Reveal>
                <p className="text-overline">Free consultation</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1
                  id="quote-page-heading"
                  className="font-display font-[800] text-[var(--color-text)] tracking-[-0.03em] leading-[1.05]"
                  style={{ fontSize: "clamp(36px, 5vw, 56px)" }}
                >
                  Get Your Free Roofing Quote
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="text-[var(--color-text-muted)] text-lg leading-relaxed">
                  Fill in the quick form and we&apos;ll call you back within 1 business hour with an honest, no-pressure assessment.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <TrustBadgeCluster variant="light" />
              </Reveal>

              <Reveal delay={0.24} className="flex flex-col gap-[var(--space-4)] pt-[var(--space-4)] border-t border-[var(--color-border)]">
                <div className="flex items-center gap-[var(--space-3)]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-accent-muted)]" aria-hidden="true">
                    <Phone size={18} strokeWidth={1.5} className="text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text)]">Prefer to call?</p>
                    <a
                      href={brand.phone_uri}
                      className="text-sm text-[var(--color-accent)] font-semibold hover:underline focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 rounded-[var(--radius-sm)]"
                    >
                      {brand.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-[var(--space-3)]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-accent-muted)]" aria-hidden="true">
                    <Clock size={18} strokeWidth={1.5} className="text-[var(--color-accent)]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--color-text)]">We respond within</p>
                    <p className="text-sm text-[var(--color-text-muted)]">1 business hour</p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right — form */}
            <Reveal delay={0.1}>
              <QuoteFormWidget />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
