"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { carouselTestimonials as stories } from "@/lib/content";

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const t = stories[index];
  const move = (d: number) =>
    setIndex((i) => (i + d + stories.length) % stories.length);

  return (
    <section
      className="bg-white"
      aria-label="Student testimonials"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") move(1);
        if (e.key === "ArrowLeft") move(-1);
      }}
    >
      <div className="container-site section-pad">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Student Stories</p>
            <h2 className="text-heading mt-3">What Our Students Say</h2>
          </div>
          <Link href="/testimonials" className="inline-action">
            All testimonials <ArrowUpRight size={18} aria-hidden />
          </Link>
        </div>

        <figure
          aria-live="polite"
          aria-atomic="true"
          className="mt-10 grid overflow-hidden rounded-xl border border-ink/10 lg:grid-cols-[18rem_1fr]"
        >
          <figcaption className="order-2 flex flex-col justify-between border-t border-ink/10 bg-white p-6 sm:p-8 lg:order-1 lg:border-t-0 lg:border-r lg:p-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brand">
                {t.country}
              </span>
              <strong className="mt-3 block text-lg font-bold tracking-tight text-ink">
                {t.name}
              </strong>
              <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                {t.role}
              </span>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-ink/10 pt-5">
              <span className="text-xs font-semibold tracking-[0.12em] text-muted-foreground tabular-nums">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(stories.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="story-switch border-ink/15 bg-white text-ink hover:border-brand hover:text-brand"
                  aria-label="Previous testimonial"
                  onClick={() => move(-1)}
                >
                  <ArrowLeft aria-hidden />
                </button>
                <button
                  type="button"
                  className="story-switch border-ink/15 bg-white text-ink hover:border-brand hover:text-brand"
                  aria-label="Next testimonial"
                  onClick={() => move(1)}
                >
                  <ArrowRight aria-hidden />
                </button>
              </div>
            </div>
          </figcaption>

          <div className="order-1 flex flex-col justify-between bg-cream p-6 sm:p-10 lg:order-2 lg:p-14">
            <blockquote className="text-[clamp(1.2rem,1.95vw,1.65rem)] font-medium leading-[1.55] tracking-[-0.02em] text-ink">
              “{t.quote}”
            </blockquote>

            <div
              className="mt-8 flex items-center gap-0.5 pt-2"
              role="group"
              aria-label="Select testimonial"
            >
              {stories.map((story, i) => {
                const active = i === index;
                return (
                  <button
                    key={story.name}
                    type="button"
                    aria-label={`Show testimonial from ${story.name}`}
                    aria-pressed={active}
                    onClick={() => setIndex(i)}
                    className="flex min-h-8 min-w-7 items-center justify-center px-1 py-2"
                  >
                    <span
                      aria-hidden
                      className={`block h-[3px] transition-all duration-300 ${
                        active
                          ? "w-8 bg-brand"
                          : "w-5 bg-ink/15 hover:bg-ink/35"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
