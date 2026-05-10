import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle, ArrowRight, Phone } from "lucide-react";
import { services, brand, seo, home } from "@/lib/content";
import { Reveal } from "@/components/primitives/Reveal";
import { TrustBadgeCluster } from "@/components/ui/TrustBadgeCluster";

type ServiceSlug = keyof typeof services;

const validSlugs: ServiceSlug[] = [
  "roof-installation",
  "roof-repair",
  "roof-replacement",
  "emergency-repair",
];

const SERVICE_IMAGES: Record<string, string> = {
  "roof-installation": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=85",
  "roof-repair": "https://images.unsplash.com/photo-1601077836997-3f03f71a6c4d?w=1200&q=85",
  "roof-replacement": "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=1200&q=85",
  "emergency-repair": "https://images.unsplash.com/photo-1612198195072-e9c2f2853ee8?w=1200&q=85",
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return validSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!validSlugs.includes(slug as ServiceSlug)) return {};
  const svc = services[slug as ServiceSlug];
  return {
    title: `${svc.heading} ${seo.default_title_suffix}`,
    description: svc.card_summary,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  if (!validSlugs.includes(slug as ServiceSlug)) notFound();

  const svc = services[slug as ServiceSlug];
  const isEmergency = slug === "emergency-repair";

  return (
    <>
      {/* Hero — split or dark depending on service */}
      <section
        aria-label={`${svc.heading} hero`}
        className={`relative min-h-[70vh] flex items-center ${isEmergency ? "bg-[var(--color-dark-bg)]" : ""}`}
      >
        {!isEmergency && (
          <Image
            src={SERVICE_IMAGES[slug]}
            alt={svc.hero.image_alt}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        )}
        {!isEmergency && <div className="absolute inset-0 hero-gradient" aria-hidden="true" />}
        {isEmergency && (
          <Image
            src={SERVICE_IMAGES[slug]}
            alt={svc.hero.image_alt}
            fill
            priority
            className="object-cover opacity-20"
            sizes="100vw"
          />
        )}

        <div className={`relative container-x pt-24 lg:pt-32 pb-[var(--space-16)] flex flex-col gap-[var(--space-6)] max-w-[56ch]`}>
          <Reveal>
            <p className="text-overline text-[var(--color-accent)]">{svc.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1
              className={`font-display font-[800] tracking-[-0.03em] leading-[1.05] ${isEmergency ? "text-white" : "text-white"}`}
              style={{ fontSize: "clamp(36px, 5vw, 60px)" }}
            >
              {svc.hero.headline}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-white/90 text-lg leading-relaxed max-w-[48ch]">
              {svc.hero.subhead}
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="flex flex-wrap gap-[var(--space-3)]">
              <Link
                href="/quote"
                className={`inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-md)] font-semibold transition-all duration-200 hover:-translate-y-[2px] focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 ${isEmergency ? "bg-[var(--color-accent)] text-[var(--color-accent-foreground)] hover:shadow-[var(--shadow-accent)] active:scale-[0.94]" : "bg-[var(--color-accent)] text-[var(--color-accent-foreground)] hover:shadow-[var(--shadow-accent)] active:scale-[0.97]"}`}
              >
                Get Free Quote
                <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href={brand.phone_uri}
                className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-md)] border border-white/40 text-white font-semibold transition-colors hover:bg-white/10 focus-visible:outline-[3px] focus-visible:outline-white focus-visible:outline-offset-2"
              >
                <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                {brand.phone}
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.24}>
            <TrustBadgeCluster />
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features-heading" className="section-y bg-[var(--color-background)]">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-[var(--space-12)] lg:grid-cols-2 lg:items-center">
            <Reveal>
              <div className="flex flex-col gap-[var(--space-6)]">
                <p className="text-overline">{svc.eyebrow}</p>
                <h2 id="features-heading" className="font-display font-bold text-3xl text-[var(--color-text)] tracking-[-0.02em]">
                  What&apos;s included
                </h2>
                <ul className="flex flex-col gap-[var(--space-4)]" role="list">
                  {svc.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-[var(--space-3)]">
                      <CheckCircle
                        size={20}
                        strokeWidth={1.5}
                        className="text-[var(--color-success)] mt-0.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-[var(--color-text)] leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center gap-[var(--space-2)] text-sm text-[var(--color-text-muted)] border-t border-[var(--color-border)] pt-[var(--space-4)]">
                  <span className="font-semibold text-[var(--color-text)]">Pricing:</span>
                  <span>{svc.starts_at}</span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] rounded-[var(--radius-hero)] overflow-hidden">
                <Image
                  src={SERVICE_IMAGES[slug]}
                  alt={svc.hero.image_alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="service-cta-heading" className="section-y bg-[var(--color-inset)]">
        <div className="container-x text-center max-w-[48ch] mx-auto">
          <Reveal>
            <h2 id="service-cta-heading" className="font-display font-bold text-3xl text-[var(--color-text)] tracking-[-0.02em] mb-[var(--space-4)]">
              {home.cta_band.heading}
            </h2>
            <p className="text-[var(--color-text-muted)] mb-[var(--space-8)]">
              {home.cta_band.subhead}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-[var(--space-3)]">
              <Link
                href="/quote"
                className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)] font-semibold transition-all hover:bg-[var(--color-accent-hover)] hover:-translate-y-[2px] focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
              >
                Get Free Quote
              </Link>
              <a
                href={brand.phone_uri}
                className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-md)] border border-[var(--color-border)] font-semibold text-[var(--color-text)] hover:bg-[var(--color-inset)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
              >
                <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                {brand.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
