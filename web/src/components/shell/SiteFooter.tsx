import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { footer, brand } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--color-dark-bg)] text-[var(--color-dark-text)]" role="contentinfo">
      {/* Main footer */}
      <div className="container-x py-[var(--space-16)]">
        <div className="grid grid-cols-1 gap-[var(--space-12)] md:grid-cols-2 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="font-display font-[800] text-xl tracking-[-0.03em] mb-[var(--space-4)]">
              <span className="text-[var(--color-accent)]">Apex</span>
              <span className="ml-1 text-[var(--color-dark-text)]">Roofing</span>
            </div>
            <p className="text-[var(--color-dark-text-muted)] text-sm leading-relaxed mb-[var(--space-6)]">
              {footer.brand.tagline}
            </p>
            <div className="flex flex-col gap-[var(--space-3)]">
              <a
                href={brand.phone_uri}
                aria-label={footer.contact.phone_aria_label}
                className="flex items-center gap-[var(--space-2)] text-sm text-[var(--color-dark-text-muted)] hover:text-[var(--color-accent)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 rounded-[var(--radius-sm)]"
              >
                <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                {footer.contact.phone}
              </a>
              <a
                href={`mailto:${footer.contact.email}`}
                className="flex items-center gap-[var(--space-2)] text-sm text-[var(--color-dark-text-muted)] hover:text-[var(--color-accent)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 rounded-[var(--radius-sm)]"
              >
                <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                {footer.contact.email}
              </a>
              <div className="flex items-start gap-[var(--space-2)] text-sm text-[var(--color-dark-text-muted)]">
                <MapPin size={16} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0" />
                <span>{footer.contact.address}</span>
              </div>
              <div className="flex items-center gap-[var(--space-2)] text-sm text-[var(--color-dark-text-muted)]">
                <Clock size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>{footer.contact.hours}</span>
              </div>
            </div>
          </div>

          {/* Services column */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-dark-text)] uppercase tracking-[var(--letter-spacing-overline)] mb-[var(--space-4)]">
              Services
            </h3>
            <ul className="flex flex-col gap-[var(--space-3)]">
              {footer.links.services.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--color-dark-text-muted)] hover:text-[var(--color-accent)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 rounded-[var(--radius-sm)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-dark-text)] uppercase tracking-[var(--letter-spacing-overline)] mb-[var(--space-4)]">
              Company
            </h3>
            <ul className="flex flex-col gap-[var(--space-3)]">
              {footer.links.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-[var(--color-dark-text-muted)] hover:text-[var(--color-accent)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 rounded-[var(--radius-sm)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Emergency CTA column */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--color-dark-text)] uppercase tracking-[var(--letter-spacing-overline)] mb-[var(--space-4)]">
              Emergency?
            </h3>
            <p className="text-sm text-[var(--color-dark-text-muted)] mb-[var(--space-4)]">
              Storm damage or urgent leak? We&apos;re available 24/7 — on-site within 45 minutes.
            </p>
            <a
              href={brand.phone_uri}
              aria-label={`Emergency line: call ${brand.phone}`}
              className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-4)] py-[var(--space-3)] rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)] font-semibold text-sm transition-colors hover:bg-[var(--color-accent-hover)] focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
            >
              <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
              {brand.phone}
            </a>
            <p className="text-xs text-[var(--color-dark-text-muted)] mt-[var(--space-2)]">
              {footer.legal.license}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--color-dark-border)]">
        <div className="container-x py-[var(--space-6)] flex flex-col gap-[var(--space-3)] md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-[var(--space-1)] md:flex-row md:items-center md:gap-[var(--space-6)]">
            <p className="text-xs text-[var(--color-dark-text-muted)]">{footer.legal.copyright}</p>
            <div className="flex items-center gap-[var(--space-4)]">
              <Link
                href="/privacy-policy"
                className="text-xs text-[var(--color-dark-text-muted)] hover:text-[var(--color-accent)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 rounded-[var(--radius-sm)]"
              >
                {footer.legal.privacy}
              </Link>
              <Link
                href="/terms-of-service"
                className="text-xs text-[var(--color-dark-text-muted)] hover:text-[var(--color-accent)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 rounded-[var(--radius-sm)]"
              >
                {footer.legal.terms}
              </Link>
            </div>
          </div>

          {/* Attribution — brief.brand.footer_attribution */}
          <p className="text-xs text-[var(--color-dark-text-muted)]">
            {footer.attribution.text}{" "}
            <a
              href={footer.attribution.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={footer.attribution.aria_label}
              className="text-[var(--color-accent)] hover:underline focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 rounded-[var(--radius-sm)]"
            >
              {footer.attribution.link_text}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
