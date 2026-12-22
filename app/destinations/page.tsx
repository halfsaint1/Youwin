import { pageMetadata } from "@/lib/metadata";
const description =
  "Compare studying in the UK, Ireland, USA, Canada and Australia. Explore current entry requirements, costs, student visas, work rights and post-study options.";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Destinations } from "@/components/sections/destinations";
import { PageHero } from "@/components/page-hero";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  ...pageMetadata(
    "Study Abroad Destinations for Nigerian Students",
    description,
    "/destinations",
  ),
  title: "Study Abroad Destinations for Nigerian Students",
  description,
  alternates: { canonical: "/destinations" },
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        breadcrumb="Destinations"
        title="Choose a Destination That Fits Your Future"
        description="Compare the real requirements, costs and opportunities before deciding where to study."
      />

      <Destinations full />
      <section className="container-site section-pad">
        <div className="text-center">
          <h2 className="text-heading">
            Not sure which country fits your profile?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-muted-foreground">
            We compare your qualifications, total budget, preferred course and
            career direction before recommending a destination.
          </p>
          <Button asChild size="lg" className="mt-7">
            <Link href="/book-consultation">
              Compare My Options
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
