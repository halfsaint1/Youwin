import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import {
  destinationGuides,
  getDestinationGuide,
} from "@/lib/destination-guides";
import { officialGuidance } from "@/lib/official-guidance";
import { CtaBand } from "@/components/sections/cta-band";
import { posts } from "@/lib/posts";
import { site } from "@/lib/site";
import { UniversityPartners } from "@/components/university-partners";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function generateStaticParams() {
  return destinationGuides.map((destination) => ({
    slug: destination.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationGuide(slug);

  if (!destination) return {};

  const description = `${destination.summary} Explore programmes, costs, visas and university partners with YouWin.`;

  return {
    title: `${destination.headline} from Nigeria`,
    description,
    keywords: destination.keywords,
    alternates: { canonical: `/destinations/${destination.slug}` },
    openGraph: {
      title: `${destination.headline} from Nigeria`,
      description,
      url: `/destinations/${destination.slug}`,
      images: [
        {
          url: `${site.url}${destination.image}`,
          alt: destination.imageAlt,
        },
      ],
    },
  };
}

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = getDestinationGuide(slug);

  if (!destination) notFound();

  const destinationUrl = `${site.url}/destinations/${destination.slug}`;
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: destination.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      {
        "@type": "ListItem",
        position: 2,
        name: "Destinations",
        item: `${site.url}/destinations`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: destination.name,
        item: destinationUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b bg-cream">
        <div className="container-site relative grid items-center gap-8 py-9 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-16">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center font-sans text-xs uppercase tracking-[0.14em] text-muted-foreground"
            >
              <Link href="/" className="hover:text-brand">
                Home
              </Link>
              <span aria-hidden className="px-2">
                /
              </span>
              <Link href="/destinations" className="hover:text-brand">
                Destinations
              </Link>
              <span aria-hidden className="px-2">
                /
              </span>
              <span className="text-brand">{destination.shortName}</span>
            </nav>

            <div className="mt-5 flex items-center gap-3">
              <Image
                src={destination.flag}
                alt=""
                width={48}
                height={32}
                className="h-8 w-auto rounded-md shadow-sm"
              />
              <p className="font-sans text-[0.6875rem] uppercase tracking-[0.16em] text-brand">
                Study destinations
              </p>
            </div>

            <h1 className="mt-5 max-w-xl text-balance text-[clamp(2rem,6vw,4.75rem)] font-bold leading-[1.05] tracking-[-0.04em] text-ink">
              {destination.headline}
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              {destination.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3 max-sm:[&>a]:w-full">
              <Button asChild size="lg">
                <Link href="/book-consultation">
                  Book Free Consultation
                  <ArrowRight className="size-4" aria-hidden />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="bg-white">
                <Link href="/apply">Start Application</Link>
              </Button>
            </div>
          </div>

          <div className="relative aspect-[5/4] overflow-hidden rounded-lg sm:aspect-[4/3] lg:aspect-[5/4]">
            <picture>
              <source
                media="(max-width: 480px)"
                srcSet={
                  destination.image.replace(".webp", "-480.webp") +
                  " 1x, " +
                  destination.image.replace(".webp", "-960.webp") +
                  " 2x"
                }
              />
              <source
                media="(max-width: 1920px)"
                srcSet={
                  destination.image.replace(".webp", "-960.webp") +
                  " 1x, " +
                  destination.image +
                  " 2x"
                }
              />
              <Image
                unoptimized
                src={destination.image}
                alt={destination.imageAlt}
                fill
                loading="eager"
                fetchPriority="high"
                className="object-cover"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* Why study */}
      <section className="container-site grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="eyebrow">Why {destination.shortName}?</p>
          <h2 className="mt-3 text-heading">
            Why study in {destination.studyInLabel}?
          </h2>
        </div>
        <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
          {destination.whyStudy}
        </p>
      </section>

      {/* Highlights */}
      <section className="border-y bg-white">
        <div className="container-site grid grid-cols-2 lg:grid-cols-4">
          {destination.highlights.map((item, index) => (
            <article
              key={item.label}
              className={`px-3 py-5 sm:px-6 sm:py-6 ${
                index % 2 === 1 ? "border-l" : ""
              } ${index >= 2 ? "border-t lg:border-t-0 lg:border-l" : ""}`}
            >
              <p className="font-sans text-[0.6875rem] uppercase tracking-[0.14em] text-brand">
                {item.label}
              </p>
              <p className="mt-2 text-lg font-bold text-ink sm:text-xl">
                {item.value}
              </p>
            </article>
          ))}
        </div>
      </section>

      <p className="container-site pt-4 pb-8 text-sm text-muted-foreground">
        Requirements and fees can change. Check the{" "}
        <a className="underline text-brand" href={officialGuidance[slug]}>
          official guidance
        </a>{" "}
        before you apply.
      </p>
      {/* University directory */}
      <UniversityPartners partners={destination.partners} />

      {/* Programs */}
      <section className="container-site py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="eyebrow">Popular programmes</p>
          <h2 className="mt-3 text-heading">
            Top programmes to study in {destination.studyInLabel}
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {destination.programs.map((program) => (
            <article key={program.title} className="border-t py-5">
              <h3 className="text-lg font-semibold text-ink">
                {program.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {program.detail}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="container-site py-16 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="eyebrow">FAQs</p>
            <h2 className="mt-3 text-heading">Common questions</h2>
          </div>
          <Accordion type="single" collapsible className="border-y">
            {destination.faq.map((item, index) => (
              <AccordionItem key={item.question} value={`item-${index}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="container-site pb-14">
        <h2 className="text-heading mb-6">Study and visa guidance</h2>
        <a href={officialGuidance[slug]} className="inline-action">
          Official student visa information for {destination.studyInLabel}{" "}
          <ArrowRight size={18} />
        </a>
        {posts
          .filter(
            (p) =>
              p.slug.includes("scholarships") ||
              p.slug.includes("best-courses") ||
              (slug === "canada" && p.slug.includes("canada")) ||
              (slug === "united-kingdom" && p.slug.includes("uk")),
          )
          .map((p) => (
            <Link
              className="block py-4 border-t hover:underline"
              key={p.slug}
              href={"/blog-news/" + p.slug}
            >
              {p.title}
            </Link>
          ))}
      </section>
      <CtaBand
        title={"Let's plan your move to " + destination.studyInLabel}
        description="Share your background, budget, and preferred intake. We'll shortlist the right options, clarify costs, and outline the visa process clearly and without pressure."
      />
    </>
  );
}
