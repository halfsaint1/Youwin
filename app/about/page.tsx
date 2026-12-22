import { pageMetadata } from "@/lib/metadata";
const description =
  "YouWin Educational Consulting helps ambitious students study abroad with honest guidance and hands-on support at every step. Offices in the UK and Nigeria.";
import type { Metadata } from "next";
import Image from "next/image";

import { coreValues } from "@/lib/content";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Stats } from "@/components/sections/stats";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  ...pageMetadata("About Us", description, "/about"),
  title: "About Us",
  description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumb="About"
        title="We help ambitious students study abroad"
        description="With honest guidance and hands-on support at every step."
      />

      {/* Intro */}
      <section className="container-site grid items-center gap-14 section-pad lg:grid-cols-2">
        <div>
          <p className="eyebrow">How we work</p>
          <h2 className="mt-3 text-heading">
            Getting accepted is only the start
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            You still need the right course, a complete application, and a visa
            that stands up to review. We work with you from your first
            consultation through to arrival, so deadlines, documents, and next
            steps are handled properly.
          </p>
          <p className="mt-4  text-pretty font-medium leading-relaxed text-ink">
            Studying overseas is a major move. Clear advice and steady support
            make it manageable.
          </p>
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl shadow-soft ring-1 ring-ink/8">
          <Image
            src="/images/about-students-selfie.jpg"
            alt="Students taking a group photo around a study table"
            fill
            priority
            sizes="(max-width:1023px) 95vw, 44vw"
            className="object-cover"
          />
        </div>
      </section>

      <Stats withDescriptions />

      {/* Our story */}
      <section className="container-site grid items-center gap-14 section-pad lg:grid-cols-2">
        <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-2xl shadow-soft ring-1 ring-ink/8 lg:order-1">
          <Image
            src="/images/about-consultant.jpg"
            alt="An adviser at her desk"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>
        <div className="order-1 lg:order-2">
          <p className="eyebrow">Our Story</p>
          <h2 className="mt-3 text-heading">Why we started YouWin</h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            Too many students were stuck with confusing processes, missed
            deadlines, and agents who disappeared when things got difficult. We
            knew students deserved clearer advice and steadier support, so we
            built YouWin to provide both.
          </p>
          <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
            Today we work from offices in the UK and Nigeria, helping students
            secure admissions, visas, and scholarships. We bring solid knowledge
            of international education systems, and we stay involved until the
            job is done.
          </p>
        </div>
      </section>

      {/* Mission, Vision & Values */}
      <section className="bg-cream">
        <div className="container-site section-pad">
          <SectionHeading
            eyebrow="Our Mission, Vision & Values"
            title="What drives us every day"
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-ink/10 bg-white p-7 sm:p-9">
              <p className="eyebrow">Our Mission</p>
              <h3 className="mt-3 text-2xl font-bold text-ink tracking-tight">
                Our promise
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                To give every student clear guidance, honest advice, and
                practical support to study abroad, without the stress,
                confusion, or hidden costs.
              </p>
            </div>
            <div className="rounded-xl border border-ink/10 bg-white p-7 sm:p-9">
              <p className="eyebrow">Our Vision</p>
              <h3 className="mt-3 text-2xl font-bold text-ink tracking-tight">
                Where we&apos;re headed
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                To be the consultancy students trust first: known for putting
                people ahead of paperwork and delivering results that hold up.
              </p>
            </div>
          </div>

          <div className="mt-16">
            <p className="eyebrow">How we work</p>
            <h3 className="mt-2 text-3xl font-bold text-ink tracking-tight">
              Our Core Values
            </h3>
          </div>
          <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value, i) => {
              return (
                <div
                  key={value.title}
                  className="border-t border-brand/35 pt-5"
                >
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-brand tabular-nums">
                    0{i + 1}
                  </span>
                  <h4 className="mt-3 text-xl font-bold text-ink tracking-tight">
                    {value.title}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
