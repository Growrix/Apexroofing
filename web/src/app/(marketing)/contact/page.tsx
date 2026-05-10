import type { Metadata } from "next";
import Link from "next/link";
import { contact, seo, brand } from "@/lib/content";
import { Reveal } from "@/components/primitives/Reveal";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: seo.contact_title,
  description: seo.contact_description,
};

export default function ContactPage() {
  return (
    <>
      <section
        aria-labelledby="contact-hero-heading"
        className="bg-[var(--color-dark-bg)] pt-24 lg:pt-32"
      >
        <div className="container-x py-[var(--space-16)] flex flex-col gap-[var(--space-6)] max-w-[56ch]">
          <Reveal>
            <p className="text-overline text-[var(--color-accent)]">{contact.page.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1
              id="contact-hero-heading"
              className="font-display font-[800] text-white tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
            >
              {contact.page.heading}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-[var(--color-dark-text-muted)] text-lg leading-relaxed">
              {contact.page.subhead}
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="contact-details-heading" className="section-y bg-[var(--color-background)]">
        <div className="container-x">
          <h2 id="contact-details-heading" className="sr-only">Contact details</h2>
          <div className="grid grid-cols-1 gap-[var(--space-12)] lg:grid-cols-2 lg:items-start">
            {/* Contact info */}
            <div className="flex flex-col gap-[var(--space-6)]">
              {[
                {
                  icon: Phone,
                  label: "Phone",
                  value: brand.phone,
                  href: brand.phone_uri,
                  description: "Call or text us",
                },
                {
                  icon: Mail,
                  label: "Email",
                  value: brand.email,
                  href: `mailto:${brand.email}`,
                  description: "We reply within 1 hour",
                },
                {
                  icon: MapPin,
                  label: "Address",
                  value: brand.address,
                  href: undefined,
                  description: "Our service area",
                },
                {
                  icon: Clock,
                  label: "Hours",
                  value: brand.hours.weekday,
                  href: undefined,
                  description: brand.hours.weekend,
                },
              ].map(({ icon: Icon, label, value, href, description }, i) => (
                <Reveal key={label} delay={i * 0.06}>
                  <div className="flex items-start gap-[var(--space-4)]">
                    <div
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-accent-muted)]"
                      aria-hidden="true"
                    >
                      <Icon size={20} strokeWidth={1.5} className="text-[var(--color-accent)]" />
                    </div>
                    <div className="flex flex-col gap-[var(--space-1)]">
                      <p className="text-sm font-semibold text-[var(--color-text)]">{label}</p>
                      {href ? (
                        <a
                          href={href}
                          className="text-[var(--color-text)] hover:text-[var(--color-accent)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 rounded-[var(--radius-sm)]"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-[var(--color-text)]">{value}</p>
                      )}
                      <p className="text-xs text-[var(--color-text-muted)]">{description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            {/* CTA block */}
            <Reveal delay={0.1}>
              <div className="flex flex-col gap-[var(--space-6)] p-[var(--space-8)] rounded-[var(--radius-card)] bg-[var(--color-inset)] border border-[var(--color-border)]">
                <h3 className="font-display font-bold text-2xl text-[var(--color-text)] tracking-[-0.02em]">
                  Ready for a free quote?
                </h3>
                <p className="text-[var(--color-text-muted)] leading-relaxed">
                  Our friendly team will assess your roofing needs and provide a detailed, no-obligation estimate.
                </p>
                <Link
                  href="/quote"
                  className="inline-flex items-center justify-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)] font-semibold transition-all hover:bg-[var(--color-accent-hover)] hover:-translate-y-[2px] focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
                >
                  Get Free Quote
                </Link>
                <p className="text-xs text-[var(--color-text-muted)] text-center">
                  Or call us directly at{" "}
                  <a
                    href={brand.phone_uri}
                    className="font-semibold text-[var(--color-accent)] hover:underline focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)]"
                  >
                    {brand.phone}
                  </a>
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
