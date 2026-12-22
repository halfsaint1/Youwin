import { pageMetadata } from "@/lib/metadata";
const description =
  "Book your free consultation with YouWin Educational Consulting. Pick a date and time, and we'll identify the courses, universities, and destinations that suit you best.";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";

import { roadmap } from "@/lib/content";
import { site } from "@/lib/site";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BookConsultationForm } from "@/components/book-consultation-form";
import { BOOKING_TIMEZONE_LABEL } from "@/lib/booking";

export const metadata: Metadata = {
  ...pageMetadata(
    "Book a Free Consultation",
    description,
    "/book-consultation",
  ),
  title: "Book a Free Consultation",
  description,
  alternates: { canonical: "/book-consultation" },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: site.url },
    { "@type": "ListItem", position: 2, name: "Book Free Consultation" },
  ],
};

const faqs = [
  {
    question: "Is the consultation really free?",
    answer:
      "Yes. Your first consultation is completely free and there is no obligation to continue with our services afterwards.",
  },
  {
    question: "What should I prepare before the call?",
    answer:
      "Have your latest results (WAEC, NECO, degree or HND transcripts), your preferred courses or destinations, and a rough budget for tuition and living costs. If you don't have everything yet, that's fine; we'll help you work out what you need.",
  },
  {
    question: "Which time zone are the slots in?",
    answer: `All slots are shown in ${BOOKING_TIMEZONE_LABEL}. If you're booking from outside Nigeria, we also show the matching time where you are.`,
  },
  {
    question: "Can parents or guardians join?",
    answer:
      "Yes. Parents and guardians are welcome to join, and it's a good chance to ask about costs, safety and the visa process.",
  },
];

export default function BookConsultationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="border-b border-ink/10 bg-cream">
        <div className="container-site py-10 sm:py-14 lg:py-16">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand"
          >
            <span aria-hidden className="h-0.5 w-6 shrink-0 bg-brand" />
            <Link
              href="/"
              className="shrink-0 whitespace-nowrap underline-offset-4 hover:underline"
            >
              Home
            </Link>
            <ChevronRight
              size={13}
              className="shrink-0 text-muted-foreground"
              aria-hidden
            />
            <span aria-current="page" className="text-muted-foreground">
              Book Free Consultation
            </span>
          </nav>

          <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-12">
            <h1 className="max-w-3xl text-[clamp(2rem,4.3vw,3.6rem)] font-bold leading-[1.06] tracking-[-0.048em] text-ink">
              Book your free consultation
            </h1>
            <div className="lg:pb-1">
              <p className="max-w-lg text-pretty text-base leading-relaxed text-muted-foreground">
                Pick a date and time that works for you. An adviser will review
                your qualifications, realistic universities, costs, and visa
                steps in one focused session.
              </p>
              <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.11em] text-brand">
                <span>Free first session</span>
                <span aria-hidden className="text-ink/25">
                  ·
                </span>
                <span>Phone, WhatsApp or video</span>
                <span aria-hidden className="text-ink/25">
                  ·
                </span>
                <span>No obligation</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="booking" className="bg-white">
        <div className="container-site py-10 sm:py-14 lg:py-16">
          <BookConsultationForm />
        </div>
      </section>

      <section className="border-y border-ink/10 bg-cream">
        <div className="container-site section-pad">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">What happens next</p>
              <h2 className="text-heading mt-3">
                From your first call to arrival day
              </h2>
            </div>
            <Link href="/apply" className="inline-action">
              Ready to apply now? <ArrowUpRight size={17} aria-hidden />
            </Link>
          </div>
          <ol className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((step, index) => (
              <li key={step.title} className="border-t border-brand/35 pt-5">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand tabular-nums">
                  {String(index + 1).padStart(2, "0")} / 04
                </span>
                <h3 className="mt-3 text-lg font-bold tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-site section-pad">
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="eyebrow">Good to know</p>
              <h2 className="text-heading mt-3">Before you book</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
                Have questions before picking a slot? Here is what most students
                and parents ask first.
              </p>
            </div>
            <Accordion type="single" collapsible className="border-y border-ink/12">
              {faqs.map((item, i) => (
                <AccordionItem key={item.question} value={`faq-${i}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </>
  );
}
