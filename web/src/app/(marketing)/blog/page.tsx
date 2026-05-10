import type { Metadata } from "next";
import { blog, seo } from "@/lib/content";
import { Reveal } from "@/components/primitives/Reveal";
import { BlogCard } from "@/components/cards/BlogCard";

export const metadata: Metadata = {
  title: seo.blog_title,
  description: seo.blog_description,
};

const BLOG_IMAGES: Record<string, string> = {
  "how-to-spot-roof-damage-after-a-storm": "https://images.unsplash.com/photo-1573496527892-904f897eb744?w=800&q=80",
  "repair-vs-replacement-how-to-decide": "https://images.unsplash.com/photo-1601077836997-3f03f71a6c4d?w=800&q=80",
  "5-signs-your-roof-needs-attention": "https://images.unsplash.com/photo-1632823471406-4c5c7e4c6f24?w=800&q=80",
  "how-to-choose-roofing-materials": "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  "emergency-roof-repair-what-to-do": "https://images.unsplash.com/photo-1612198195072-e9c2f2853ee8?w=800&q=80",
  "roof-maintenance-checklist": "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
};

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section
        aria-label="Blog hero"
        className="bg-[var(--color-background)] pt-24 lg:pt-32"
      >
        <div className="container-x py-[var(--space-16)] flex flex-col gap-[var(--space-6)] max-w-[52ch]">
          <Reveal>
            <p className="text-overline">{blog.page.eyebrow}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1
              className="font-display font-[800] text-[var(--color-text)] tracking-[-0.03em] leading-[1.05]"
              style={{ fontSize: "clamp(32px, 5vw, 52px)" }}
            >
              {blog.page.heading}
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="text-[var(--color-text-muted)] text-lg leading-relaxed">
              {blog.page.subhead}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Posts grid */}
      <section aria-labelledby="blog-posts-heading" className="section-y bg-[var(--color-inset)]">
        <div className="container-x">
          <h2 id="blog-posts-heading" className="sr-only">All blog posts</h2>
          <div className="grid grid-cols-1 gap-[var(--space-6)] sm:grid-cols-2 lg:grid-cols-3">
            {blog.posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 0.05}>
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
    </>
  );
}
