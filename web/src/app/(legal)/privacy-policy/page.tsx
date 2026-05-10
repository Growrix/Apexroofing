import type { Metadata } from "next";
import { legal, seo } from "@/lib/content";
import { Reveal } from "@/components/primitives/Reveal";

export const metadata: Metadata = {
  title: seo.privacy_title,
  description: "Privacy policy for Apex Roofing Co.",
};

export default function PrivacyPolicyPage() {
  return (
    <section aria-labelledby="privacy-heading" className="section-y">
      <div className="container-x max-w-[780px] mx-auto">
        <Reveal>
          <h1
            id="privacy-heading"
            className="font-display font-[800] text-[var(--color-text)] tracking-[-0.03em] mb-[var(--space-8)]"
            style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
          >
            {legal.privacy.title}
          </h1>
        </Reveal>
        <Reveal delay={0.06}>
          <div className="prose prose-lg max-w-none text-[var(--color-text-muted)]">
            {legal.privacy.sections.map((section) => (
              <div key={section.heading} className="mb-[var(--space-8)]">
                <h2 className="font-display font-bold text-xl text-[var(--color-text)] mb-[var(--space-3)]">
                  {section.heading}
                </h2>
                <p className="leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
