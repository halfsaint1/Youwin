import { pageMetadata } from "@/lib/metadata";
const description =
  "Get expert support at every stage: university & course selection, application support, student visa assistance, scholarship guidance, career guidance, and pre & post-arrival support.";
import type { Metadata } from "next";

import { services } from "@/lib/content";
import { site } from "@/lib/site";
import { PageHero } from "@/components/page-hero";
import { ServicesGrid } from "@/components/sections/services-grid";
import { Roadmap } from "@/components/sections/roadmap";
import { CtaBand } from "@/components/sections/cta-band";
import { Faq } from "@/components/sections/faq";

export const metadata: Metadata = {
  ...pageMetadata(
    "Study Abroad Services — Admissions, Visas & Scholarships",
    description,
    "/services",
  ),
  title: "Study Abroad Services — Admissions, Visas & Scholarships",
  description,
  alternates: { canonical: "/services" },
};

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "YouWin Educational Consulting Services",
  itemListElement: services.map((service, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Service",
      name: service.title,
      description: service.description,
      provider: {
        "@type": "EducationalOrganization",
        name: site.name,
        url: site.url,
      },
      url: `${site.url}/services#${service.slug}`,
    },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <PageHero
        breadcrumb="Services"
        title="Get Expert Support at Every Stage"
        description="From choosing the right course to settling into your new city — one dedicated team, end to end."
      />

      <ServicesGrid full />

      <Roadmap />
      <Faq />
      <CtaBand />
    </>
  );
}
