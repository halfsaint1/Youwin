import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/content";
export function ServicesGrid({ full = false }: { full?: boolean }) {
  return (
    <section className="container-site section-pad grid gap-8 lg:gap-20 lg:grid-cols-[.8fr_1.5fr]">
      <div className="lg:sticky lg:top-32 self-start">
        <h2 className="text-heading">
          {full ? "Our Services" : "Expert Support at Every Step"}
        </h2>
        <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
          From your first consultation to your first day on campus, our team
          handles the details that make the difference.
        </p>
        <Link
          className="inline-action mt-5"
          href={full ? "/book-consultation" : "/services"}
        >
          {full ? "Book a Free Consultation" : "Explore Our Services"}{" "}
          <ArrowRight size={18} />
        </Link>
      </div>
      <div className="border-b border-ink/10">
        {services.map((s, i) => (
          <article
            id={s.slug}
            key={s.slug}
            className="group grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-3 border-t border-ink/10 px-2 py-7 transition-colors duration-200 hover:bg-cream/70 sm:grid-cols-[auto_1fr_auto] sm:px-4"
          >
            <span className="mt-0.5 inline-flex size-8 items-center justify-center rounded-full bg-brand-soft text-xs font-bold text-brand">
              0{i + 1}
            </span>
            <div className="min-w-0">
              <h3 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
                {s.title}
              </h3>
              <p className="mt-2 max-w-lg leading-relaxed text-muted-foreground">
                {s.description}
              </p>
            </div>
            <Link
              className="inline-action col-start-2 self-center sm:col-start-auto"
              href={full ? "/apply" : "/services#" + s.slug}
              aria-label={
                (full ? "Apply Now for " : "How we help with ") + s.title
              }
            >
              {full ? "Apply Now" : "How we help"}
              <ArrowUpRight size={16} aria-hidden />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
