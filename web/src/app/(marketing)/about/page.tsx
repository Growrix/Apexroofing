import type { Metadata } from "next";
import Link from "next/link";
import { about, seo, home, brand } from "@/lib/content";
import { Reveal } from "@/components/primitives/Reveal";
import { TrustBadgeCluster } from "@/components/ui/TrustBadgeCluster";
import { ArrowRight, Phone, ShieldCheck, Award, Star } from "lucide-react";
import Image from "next/image";

export const metadata: Metadata = {
  title: seo.about_title,
  description: seo.about_description,
};

const HERO_IMAGE = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=85";
const TEAM_IMAGE = "https://images.unsplash.com/photo-1560472355-536de3962603?w=800&q=80";

export default function AboutPage() {
  return (
    <>
      {/* Hero — Editorial Split (Pattern B) */}
      <section
        aria-label="About Apex Roofing Co. hero"
        className="pt-20 lg:pt-24 bg-[var(--color-background)]"
      >
        <div className="container-x py-[var(--space-16)]">
          <div className="grid grid-cols-1 gap-[var(--space-12)] lg:grid-cols-2 lg:items-center">
            {/* Text panel — left */}
            <div className="flex flex-col gap-[var(--space-6)]">
              <Reveal>
                <p className="text-overline">{about.hero.eyebrow}</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h1
                  className="font-display font-[800] text-[var(--color-text)] tracking-[-0.03em] leading-[1.05]"
                  style={{ fontSize: "clamp(36px, 5vw, 60px)" }}
                >
                  {about.hero.heading}
                </h1>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="text-[var(--color-text-muted)] text-lg leading-relaxed max-w-[48ch]">
                  {about.hero.subhead}
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <TrustBadgeCluster variant="light" />
              </Reveal>
              <Reveal delay={0.24}>
                <div className="flex flex-wrap gap-[var(--space-3)]">
                  <Link
                    href="/quote"
                    className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-3)] rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)] font-semibold transition-all hover:bg-[var(--color-accent-hover)] hover:-translate-y-[2px] hover:shadow-[var(--shadow-accent)] focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
                  >
                    Get Free Quote
                    <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </Link>
                  <a
                    href={brand.phone_uri}
                    className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-3)] rounded-[var(--radius-md)] border border-[var(--color-border)] font-semibold text-[var(--color-text)] hover:bg-[var(--color-inset)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
                  >
                    <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                    {brand.phone}
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Media panel — right, clipped with --radius-hero */}
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/3] rounded-[var(--radius-hero)] overflow-hidden">
                <Image
                  src={HERO_IMAGE}
                  alt={about.hero.image_alt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section aria-labelledby="story-heading" className="section-y bg-[var(--color-inset)]">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-[var(--space-12)] lg:grid-cols-2 lg:items-start">
            <Reveal>
              <div className="relative aspect-[3/2] rounded-[var(--radius-card)] overflow-hidden">
                <Image
                  src={TEAM_IMAGE}
                  alt="Apex Roofing team"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="flex flex-col gap-[var(--space-6)]">
              <p className="text-overline">{about.story.eyebrow}</p>
              <h2 id="story-heading" className="font-display font-bold text-3xl text-[var(--color-text)] tracking-[-0.02em]">
                {about.story.heading}
              </h2>
              <p className="text-[var(--color-text-muted)] leading-relaxed">{about.story.body}</p>
              <p className="text-[var(--color-text-muted)] leading-relaxed">{about.story.body_2}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section aria-labelledby="credentials-heading" className="section-y bg-[var(--color-dark-bg)]">
        <div className="container-x">
          <Reveal className="text-center max-w-[40ch] mx-auto mb-[var(--space-12)]">
            <p className="text-overline text-[var(--color-accent)]">{about.credentials.eyebrow}</p>
            <h2 id="credentials-heading" className="font-display font-bold text-3xl text-white tracking-[-0.02em] mt-[var(--space-3)] mb-[var(--space-4)]">
              {about.credentials.heading}
            </h2>
            <p className="text-[var(--color-dark-text-muted)]">{about.credentials.subhead}</p>
          </Reveal>
          <div className="grid grid-cols-1 gap-[var(--space-6)] md:grid-cols-3">
            {[
              { icon: ShieldCheck, text: about.credentials.license },
              { icon: Award, text: about.credentials.insurance },
              { icon: Star, text: about.credentials.warranty },
            ].map(({ icon: Icon, text }, i) => (
              <Reveal key={text} delay={i * 0.08}>
                <div className="flex flex-col items-center text-center gap-[var(--space-4)] p-[var(--space-8)] rounded-[var(--radius-card)] bg-[var(--color-dark-surface)] border border-[var(--color-dark-border)]">
                  <Icon size={32} strokeWidth={1.5} className="text-[var(--color-accent)]" aria-hidden="true" />
                  <p className="font-semibold text-[var(--color-dark-text)]">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section aria-labelledby="values-heading" className="section-y bg-[var(--color-background)]">
        <div className="container-x">
          <Reveal className="text-center max-w-[40ch] mx-auto mb-[var(--space-12)]">
            <p className="text-overline">{about.values.eyebrow}</p>
            <h2 id="values-heading" className="font-display font-bold text-3xl text-[var(--color-text)] tracking-[-0.02em] mt-[var(--space-3)]">
              {about.values.heading}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-[var(--space-8)] md:grid-cols-3">
            {about.values.items.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="flex flex-col gap-[var(--space-4)] p-[var(--space-6)] rounded-[var(--radius-card)] bg-[var(--color-card)] border border-[var(--color-border)] shadow-[var(--shadow-sm)]">
                  <h3 className="font-display font-bold text-xl text-[var(--color-text)]">{item.title}</h3>
                  <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section aria-labelledby="team-heading" className="section-y bg-[var(--color-inset)]">
        <div className="container-x text-center max-w-[56ch] mx-auto">
          <Reveal>
            <p className="text-overline">{about.team.eyebrow}</p>
            <h2 id="team-heading" className="font-display font-bold text-3xl text-[var(--color-text)] tracking-[-0.02em] mt-[var(--space-3)] mb-[var(--space-4)]">
              {about.team.heading}
            </h2>
            <p className="text-[var(--color-text-muted)] leading-relaxed">{about.team.subhead}</p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section aria-labelledby="about-cta-heading" className="section-y bg-[var(--color-accent)]">
        <div className="container-x text-center max-w-[48ch] mx-auto">
          <Reveal>
            <h2 id="about-cta-heading" className="font-display font-bold text-3xl text-white tracking-[-0.02em] mb-[var(--space-4)]">
              {home.cta_band.heading}
            </h2>
            <p className="text-white/90 mb-[var(--space-8)]">{home.cta_band.subhead}</p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-md)] bg-white text-[var(--color-accent)] font-bold transition-all hover:-translate-y-[2px] hover:shadow-lg focus-visible:outline-[3px] focus-visible:outline-white focus-visible:outline-offset-2"
            >
              Get Free Quote
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
