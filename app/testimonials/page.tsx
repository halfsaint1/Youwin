import { pageMetadata } from "@/lib/metadata";
const description =
  "Real stories from YouWin students now studying in the UK, Ireland, Canada, and Australia, from first consultation to visa approval and beyond.";
import { homeTestimonials, caseStudies } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata = {
  ...pageMetadata("Student Success Stories", description, "/testimonials"),
  title: "Student Success Stories",
  description,
  alternates: { canonical: "/testimonials" },
};
export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Testimonials"
        title="What Our Students Say"
        description="Real journeys from first consultation to arrival day across the UK, Ireland, Canada, and Australia."
      />
      {[
        {
          eyebrow: "In-depth journeys",
          heading: "Student Case Studies",
          intro:
            "A closer look at how we guided these students and families from application to arrival.",
          stories: caseStudies,
          bg: "bg-white",
        },
        {
          eyebrow: "Student voices",
          heading: "Trusted by Students and Families",
          intro: null,
          stories: homeTestimonials,
          bg: "bg-cream border-t border-ink/8",
        },
      ].map((group) => (
        <section key={group.heading} className={group.bg}>
          <div className="container-site section-pad">
            <p className="eyebrow">{group.eyebrow}</p>
            <h2 className="mt-2 text-heading">{group.heading}</h2>
            {group.intro && (
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                {group.intro}
              </p>
            )}
            <div className="mt-10 divide-y divide-ink/12 border-y border-ink/12">
              {group.stories.map((t) => (
                <figure
                  key={t.name}
                  className="grid gap-6 py-9 md:grid-cols-[16rem_1fr] md:gap-14 md:py-11"
                >
                  <figcaption>
                    <strong className="block text-lg font-bold tracking-tight text-ink">
                      {t.name}
                    </strong>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {t.role}
                    </p>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                      {t.country}
                    </p>
                  </figcaption>
                  <div className="max-w-3xl">
                    <blockquote className="text-lg font-medium leading-[1.55] tracking-[-0.02em] text-ink sm:text-xl md:text-[1.4rem]">
                      “{t.quote}”
                    </blockquote>
                    <p className="mt-5 text-xs font-medium text-muted-foreground">
                      {t.tags.join(" · ")}
                    </p>
                  </div>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
