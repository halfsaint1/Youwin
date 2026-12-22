import { pageMetadata } from "@/lib/metadata";
const description =
  "Current study abroad guides for Nigerian students covering UK and Canada visas, scholarships, course selection and safe application planning.";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, Mail } from "lucide-react";

import { posts, toSummary } from "@/lib/posts";
import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { BlogGrid } from "@/components/blog/blog-grid";
import { NewsletterForm } from "@/components/newsletter-form";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  ...pageMetadata(
    "Study Abroad Guides for Nigerian Students",
    description,
    "/blog-news",
  ),
  title: "Study Abroad Guides for Nigerian Students",
  description,
  alternates: { canonical: "/blog-news" },
};

export default function BlogPage() {
  const summaries = posts.map(toSummary);
  const featured = summaries[0];

  return (
    <>
      <PageHero
        breadcrumb="Blog & News"
        title="Study Abroad Guides for Nigerian Students"
        description="Practical, source-checked guidance on admissions, visas, scholarships and choosing the right course."
      />

      <section className="container-site pt-14 sm:pt-20">
        <div>
          <article className="group relative grid overflow-hidden rounded-2xl border border-ink/10 bg-cream shadow-[0_18px_48px_-28px_rgba(16,47,36,0.16)] lg:grid-cols-[1.15fr_1fr]">
            <div className="relative aspect-[16/10] overflow-hidden bg-muted lg:aspect-auto lg:min-h-[26rem]">
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="flex flex-col justify-center p-5 sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent">Featured guide</Badge>
                <Badge>{featured.category}</Badge>
              </div>
              <h2 className="mt-5 text-balance text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl lg:text-4xl">
                <Link
                  href={`/blog-news/${featured.slug}`}
                  className="transition-colors after:absolute after:inset-0 group-hover:text-brand focus-visible:outline-none"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 text-pretty leading-relaxed text-muted-foreground sm:text-lg">
                {featured.excerpt}
              </p>
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.1em] text-muted-foreground">
                <span>{featured.author}</span>
                <span aria-hidden>·</span>
                <time dateTime={featured.dateISO}>{featured.date}</time>
                <span aria-hidden>·</span>
                <span className="flex items-center gap-1">
                  <Clock className="size-3" aria-hidden />
                  {featured.readingTime}
                </span>
              </p>
              <p className="mt-8 flex items-center gap-2 font-semibold text-brand">
                Read the guide
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden
                />
              </p>
            </div>
          </article>
        </div>
      </section>

      <section
        aria-labelledby="all-guides-heading"
        className="container-site py-16 sm:py-20"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Browse by topic</p>
            <h2
              id="all-guides-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              Latest guides
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Every guide links to official sources, so you can confirm rules and
            deadlines before you apply.
          </p>
        </div>
        <BlogGrid posts={summaries} featuredSlug={featured.slug} />
      </section>

      <section className="container-site pb-20 sm:pb-24">
        <div>
          <div className="relative overflow-hidden rounded-xl border border-ink/10 bg-cream px-5 py-8 sm:px-12 sm:py-14">
            <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
              <div>
                <p className="eyebrow flex items-center gap-2">
                  <Mail className="size-4" aria-hidden />
                  Newsletter
                </p>
                <h2 className="mt-3 text-balance text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Get new guides and deadline reminders
                </h2>
                <p className="mt-3 max-w-xl text-pretty leading-relaxed text-muted-foreground">
                  Visa rule changes, scholarship openings and intake deadlines
                  for Nigerian students, sent straight to your inbox.
                </p>
              </div>
              <NewsletterForm id="blog-newsletter-email" />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
