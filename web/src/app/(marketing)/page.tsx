"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Phone, AlertTriangle } from "lucide-react";
import { home, brand, services, reviews, blog, areas } from "@/lib/content";
import { TrustBadgeCluster } from "@/components/ui/TrustBadgeCluster";
import { CounterCluster } from "@/components/ui/CounterCluster";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { BlogCard } from "@/components/cards/BlogCard";
import { Reveal } from "@/components/primitives/Reveal";
import { track } from "@/lib/analytics";

// Hero images from Unsplash (real free stock photos)
const HERO_IMAGE = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=85";
const BEFORE_IMAGE = "https://images.unsplash.com/photo-1632823471406-4c5c7e4c6f24?w=900&q=80";
const AFTER_IMAGE = "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80";

const SERVICE_IMAGES: Record<string, string> = {
  "roof-installation": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  "roof-repair": "https://images.unsplash.com/photo-1601077836997-3f03f71a6c4d?w=800&q=80",
  "roof-replacement": "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
  "emergency-repair": "https://images.unsplash.com/photo-1612198195072-e9c2f2853ee8?w=800&q=80",
};

const BLOG_IMAGES: Record<string, string> = {
  "how-to-spot-roof-damage-after-a-storm": "https://images.unsplash.com/photo-1573496527892-904f897eb744?w=800&q=80",
  "repair-vs-replacement-how-to-decide": "https://images.unsplash.com/photo-1601077836997-3f03f71a6c4d?w=800&q=80",
  "5-signs-your-roof-needs-attention": "https://images.unsplash.com/photo-1632823471406-4c5c7e4c6f24?w=800&q=80",
};

export default function HomePage() {
  const prefersReduced = useReducedMotion();

  const wordVariants = {
    hidden: { opacity: 0, y: prefersReduced ? 0 : 12 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.32,
        delay: i * 0.08,
        ease: [0.16, 1, 0.3, 1] as number[],
      },
    }),
  };

  const headlineWords1 = home.hero.headline_1.split(" ");
  const headlineWords2 = home.hero.headline_2.split(" ");
  const allWords = [...headlineWords1, ...headlineWords2];

  return (
    <>
      {/* ====================================================
          SECTION 1 — HERO (Full-Bleed Cinematic — Pattern A)
          ==================================================== */}
      <section
        aria-label="Hero — roofing services introduction"
        className="relative min-h-[100svh] flex flex-col justify-end overflow-hidden"
      >
        {/* Background image */}
        <Image
          src={HERO_IMAGE}
          alt={home.hero.image_alt}
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Gradient overlay — ≥0.55 opacity as required */}
        <div className="absolute inset-0 hero-gradient" aria-hidden="true" />

        {/* Content — bottom-left as per Pattern A */}
        <div className="relative container-x pb-[var(--space-16)] pt-32 flex flex-col">
          {/* Overline eyebrow */}
          <motion.p
            className="text-overline text-[var(--color-accent)] mb-[var(--space-6)]"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, letterSpacing: "0.25em" }}
            animate={{ opacity: 1, letterSpacing: "0.1em" }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {home.hero.eyebrow}
          </motion.p>

          {/* Headline with word-by-word reveal */}
          <h1
            className="font-display font-[800] text-white leading-[1.05] tracking-[-0.03em] mb-[var(--space-6)]"
            style={{ fontSize: "clamp(48px, 8vw, 80px)" }}
          >
            <span className="block">
              {headlineWords1.map((word, i) => (
                <motion.span
                  key={`w1-${i}`}
                  custom={i}
                  variants={wordVariants}
                  initial="hidden"
                  animate="visible"
                  style={{ display: "inline-block", marginRight: "0.25em" }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="block text-[var(--color-accent)]">
              {headlineWords2.map((word, i) => (
                <motion.span
                  key={`w2-${i}`}
                  custom={headlineWords1.length + i}
                  variants={wordVariants}
                  initial="hidden"
                  animate="visible"
                  style={{ display: "inline-block", marginRight: "0.25em" }}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Subhead */}
          <motion.p
            className="text-white/90 text-lg lg:text-xl max-w-[60ch] whitespace-normal overflow-visible mb-[var(--space-8)]"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.28,
              delay: allWords.length * 0.08 + 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {home.hero.subhead}
          </motion.p>

          {/* CTA cluster */}
          <motion.div
            className="flex flex-wrap items-center gap-[var(--space-3)] mb-[var(--space-8)]"
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.26,
              delay: allWords.length * 0.08 + 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <Link
              href="/quote"
              onClick={() => track("cta_quote_clicked", { location: "hero" })}
              className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)] font-semibold text-base transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[var(--shadow-accent)] active:scale-[0.97] focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
            >
              {home.hero.cta_primary}
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <a
              href={brand.phone_uri}
              onClick={() => track("cta_call_clicked", { location: "hero" })}
              className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-md)] border border-white/40 text-white font-semibold text-base transition-all duration-200 hover:bg-white/10 focus-visible:outline-[3px] focus-visible:outline-white focus-visible:outline-offset-2"
            >
              <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
              {home.hero.cta_secondary}
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.22,
              delay: allWords.length * 0.08 + 0.28,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <TrustBadgeCluster />
          </motion.div>
        </div>
      </section>

      {/* ====================================================
          SECTION 2 — COUNTER STRIP (dark surface, proof)
          ==================================================== */}
      <section
        aria-label="Business proof metrics"
        className="bg-[var(--color-dark-bg)] py-[var(--space-12)]"
      >
        <div className="container-x">
          <CounterCluster />
        </div>
      </section>

      {/* ====================================================
          SECTION 3 — SERVICES CAPABILITY MAP
          ==================================================== */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="section-y bg-[var(--color-background)]"
      >
        <div className="container-x">
          <Reveal className="text-center max-w-[48ch] mx-auto mb-[var(--space-12)]">
            <p className="text-overline mb-[var(--space-3)]">{home.services.eyebrow}</p>
            <h2 id="services-heading" className="font-display font-bold text-3xl lg:text-4xl text-[var(--color-text)] tracking-[-0.02em] mb-[var(--space-4)]">
              {home.services.heading}
            </h2>
            <p className="text-[var(--color-text-muted)] leading-relaxed">{home.services.subhead}</p>
          </Reveal>

          <div className="grid grid-cols-1 gap-[var(--space-6)] sm:grid-cols-2 lg:grid-cols-4">
            {(["roof-installation", "roof-repair", "roof-replacement", "emergency-repair"] as const).map(
              (slug, i) => {
                const svc = services[slug];
                return (
                  <Reveal key={slug} delay={i * 0.06}>
                    <ServiceCard
                      slug={slug}
                      eyebrow={svc.eyebrow}
                      heading={svc.heading}
                      summary={svc.card_summary}
                      startsAt={svc.starts_at}
                      imageSrc={SERVICE_IMAGES[slug]}
                      imageAlt={svc.hero.image_alt}
                      href={`/services/${slug}`}
                    />
                  </Reveal>
                );
              }
            )}
          </div>

          <Reveal className="text-center mt-[var(--space-10)]">
            <Link
              href="/services"
              className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-3)] rounded-[var(--radius-md)] border border-[var(--color-border)] font-semibold text-sm text-[var(--color-text)] hover:bg-[var(--color-inset)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
            >
              See All Services
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ====================================================
          SECTION 4 — BEFORE / AFTER PROOF
          ==================================================== */}
      <section
        aria-labelledby="proof-heading"
        className="section-y bg-[var(--color-inset)]"
      >
        <div className="container-x">
          <Reveal className="text-center max-w-[40ch] mx-auto mb-[var(--space-10)]">
            <p className="text-overline mb-[var(--space-3)]">{home.proof.eyebrow}</p>
            <h2 id="proof-heading" className="font-display font-bold text-3xl lg:text-4xl text-[var(--color-text)] tracking-[-0.02em] mb-[var(--space-4)]">
              {home.proof.heading}
            </h2>
            <p className="text-[var(--color-text-muted)]">{home.proof.subhead}</p>
          </Reveal>

          <Reveal>
            <BeforeAfterSlider
              beforeSrc={BEFORE_IMAGE}
              afterSrc={AFTER_IMAGE}
              beforeAlt="Damaged roof before Apex Roofing repair"
              afterAlt="Beautifully repaired roof after Apex Roofing"
              beforeLabel={home.proof.before_label}
              afterLabel={home.proof.after_label}
              className="max-w-[900px] mx-auto"
            />
          </Reveal>
        </div>
      </section>

      {/* ====================================================
          SECTION 5 — HOW IT WORKS (Process)
          ==================================================== */}
      <section
        aria-labelledby="process-heading"
        className="section-y bg-[var(--color-background)]"
      >
        <div className="container-x">
          <Reveal className="text-center max-w-[40ch] mx-auto mb-[var(--space-12)]">
            <p className="text-overline mb-[var(--space-3)]">{home.process.eyebrow}</p>
            <h2 id="process-heading" className="font-display font-bold text-3xl lg:text-4xl text-[var(--color-text)] tracking-[-0.02em]">
              {home.process.heading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 gap-[var(--space-8)] md:grid-cols-3">
            {home.process.steps.map((step, i) => (
              <Reveal key={step.number} delay={i * 0.08}>
                <div className="flex flex-col gap-[var(--space-4)]">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-accent-muted)] text-[var(--color-accent)] font-display font-bold text-lg"
                    aria-hidden="true"
                  >
                    {step.number}
                  </div>
                  <h3 className="font-display font-bold text-xl text-[var(--color-text)]">{step.title}</h3>
                  <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================
          SECTION 6 — CUSTOMER TESTIMONIALS
          ==================================================== */}
      <section
        aria-labelledby="testimonials-heading"
        className="section-y bg-[var(--color-inset)]"
      >
        <div className="container-x">
          <Reveal className="text-center max-w-[48ch] mx-auto mb-[var(--space-12)]">
            <p className="text-overline mb-[var(--space-3)]">{reviews.page.eyebrow}</p>
            <h2 id="testimonials-heading" className="font-display font-bold text-3xl lg:text-4xl text-[var(--color-text)] tracking-[-0.02em] mb-[var(--space-4)]">
              {reviews.page.heading}
            </h2>
            <p className="text-[var(--color-text-muted)]">{reviews.page.subhead}</p>
          </Reveal>

          <div className="grid grid-cols-1 gap-[var(--space-6)] md:grid-cols-2 lg:grid-cols-3">
            {reviews.items.slice(0, 3).map((review, i) => (
              <Reveal key={review.id} delay={i * 0.06}>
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

          <Reveal className="text-center mt-[var(--space-10)]">
            <Link
              href="/reviews"
              className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-3)] rounded-[var(--radius-md)] border border-[var(--color-border)] font-semibold text-sm text-[var(--color-text)] hover:bg-[var(--color-surface)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
            >
              View All Reviews
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ====================================================
          SECTION 7 — EMERGENCY SERVICE HIGHLIGHT
          ==================================================== */}
      <section
        aria-labelledby="emergency-heading"
        className="section-y bg-[var(--color-dark-bg)]"
      >
        <div className="container-x">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-[var(--space-8)]">
            <Reveal className="flex flex-col gap-[var(--space-4)] max-w-[48ch]">
              <div className="flex items-center gap-[var(--space-2)]">
                <AlertTriangle size={20} strokeWidth={1.5} className="text-[var(--color-accent)]" aria-hidden="true" />
                <p className="text-overline text-[var(--color-accent)]">{home.emergency_band.eyebrow}</p>
              </div>
              <h2 id="emergency-heading" className="font-display font-bold text-3xl text-white tracking-[-0.02em]">
                {home.emergency_band.heading}
              </h2>
              <p className="text-[var(--color-dark-text-muted)] leading-relaxed">
                {home.emergency_band.subhead}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <a
                href={brand.phone_uri}
                onClick={() => track("cta_emergency_clicked", { location: "emergency_band" })}
                className="inline-flex items-center gap-[var(--space-3)] px-[var(--space-8)] py-[var(--space-5)] rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)] font-bold text-lg transition-all duration-200 hover:bg-[var(--color-accent-hover)] hover:-translate-y-[2px] hover:shadow-[var(--shadow-accent)] active:scale-[0.97] focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 whitespace-nowrap"
              >
                <Phone size={22} strokeWidth={1.5} aria-hidden="true" />
                {home.emergency_band.cta}
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ====================================================
          SECTION 8 — SERVICE AREAS PREVIEW
          ==================================================== */}
      <section
        aria-labelledby="areas-heading"
        className="section-y bg-[var(--color-background)]"
      >
        <div className="container-x">
          <Reveal className="text-center max-w-[48ch] mx-auto mb-[var(--space-10)]">
            <p className="text-overline mb-[var(--space-3)]">{home.areas.eyebrow}</p>
            <h2 id="areas-heading" className="font-display font-bold text-3xl lg:text-4xl text-[var(--color-text)] tracking-[-0.02em] mb-[var(--space-4)]">
              {home.areas.heading}
            </h2>
            <p className="text-[var(--color-text-muted)]">{home.areas.subhead}</p>
          </Reveal>

          <Reveal>
            <div className="flex flex-wrap gap-[var(--space-2)] justify-center mb-[var(--space-8)]">
              {areas.cities.slice(0, 12).map((city) => (
                <span key={city} className="px-[var(--space-3)] py-[var(--space-1)] rounded-[var(--radius-full)] border border-[var(--color-border)] text-sm text-[var(--color-text-muted)] bg-[var(--color-surface)]">
                  {city}
                </span>
              ))}
              <span className="px-[var(--space-3)] py-[var(--space-1)] rounded-[var(--radius-full)] text-sm text-[var(--color-accent)] font-medium">
                + more
              </span>
            </div>
          </Reveal>

          <Reveal className="text-center">
            <Link
              href="/areas"
              className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-3)] rounded-[var(--radius-md)] bg-[var(--color-accent)] text-[var(--color-accent-foreground)] font-semibold text-sm transition-all duration-200 hover:bg-[var(--color-accent-hover)] hover:-translate-y-[2px] hover:shadow-[var(--shadow-accent)] focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2"
            >
              {home.areas.cta}
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ====================================================
          SECTION 9 — BLOG TEASER
          ==================================================== */}
      <section
        aria-labelledby="blog-heading"
        className="section-y bg-[var(--color-inset)]"
      >
        <div className="container-x">
          <Reveal className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-[var(--space-4)] mb-[var(--space-10)]">
            <div>
              <p className="text-overline mb-[var(--space-3)]">{home.blog.eyebrow}</p>
              <h2 id="blog-heading" className="font-display font-bold text-3xl text-[var(--color-text)] tracking-[-0.02em]">
                {home.blog.heading}
              </h2>
            </div>
            <Link
              href="/blog"
              className="flex items-center gap-[var(--space-1)] text-sm font-semibold text-[var(--color-accent)] whitespace-nowrap hover:text-[var(--color-accent-hover)] transition-colors focus-visible:outline-[3px] focus-visible:outline-[var(--color-focus-ring)] focus-visible:outline-offset-2 rounded-[var(--radius-sm)]"
            >
              {home.blog.cta}
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-[var(--space-6)] sm:grid-cols-2 lg:grid-cols-3">
            {blog.posts.slice(0, 3).map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.06}>
                <BlogCard
                  slug={post.slug}
                  title={post.title}
                  excerpt={post.excerpt}
                  date={post.date}
                  readTime={post.read_time}
                  category={post.category}
                  imageSrc={BLOG_IMAGES[post.slug] ?? "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"}
                  imageAlt={post.image_alt}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================
          SECTION 10 — FINAL CTA BAND
          ==================================================== */}
      <section
        aria-labelledby="final-cta-heading"
        className="section-y bg-[var(--color-accent)]"
      >
        <div className="container-x text-center max-w-[56ch] mx-auto">
          <Reveal>
            <h2 id="final-cta-heading" className="font-display font-[800] text-3xl lg:text-4xl text-white tracking-[-0.03em] mb-[var(--space-4)]">
              {home.cta_band.heading}
            </h2>
            <p className="text-white/90 text-lg mb-[var(--space-8)]">
              {home.cta_band.subhead}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-[var(--space-3)]">
              <Link
                href="/quote"
                onClick={() => track("cta_quote_clicked", { location: "cta_band" })}
                className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-md)] bg-white text-[var(--color-accent)] font-bold text-base transition-all duration-200 hover:-translate-y-[2px] hover:shadow-lg active:scale-[0.97] focus-visible:outline-[3px] focus-visible:outline-white focus-visible:outline-offset-2"
              >
                {home.cta_band.cta_primary}
                <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              <a
                href={brand.phone_uri}
                onClick={() => track("cta_call_clicked", { location: "cta_band" })}
                className="inline-flex items-center gap-[var(--space-2)] px-[var(--space-6)] py-[var(--space-4)] rounded-[var(--radius-md)] border-2 border-white/60 text-white font-bold text-base transition-all duration-200 hover:bg-white/10 focus-visible:outline-[3px] focus-visible:outline-white focus-visible:outline-offset-2"
              >
                <Phone size={18} strokeWidth={1.5} aria-hidden="true" />
                {home.cta_band.cta_secondary}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
