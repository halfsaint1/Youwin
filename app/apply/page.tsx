import { pageMetadata } from "@/lib/metadata";
const description =
  "Apply to study abroad with YouWin Educational Consulting. One simple form — share your details and our admissions team will match you with the right university, course, and visa pathway.";
import type { Metadata } from "next";
import Link from "next/link";
import { BadgeCheck, Clock, Phone, ShieldCheck } from "lucide-react";

import { site } from "@/lib/site";
import { PageHero } from "@/components/page-hero";
import { ApplicationForm } from "@/components/application-form";
import { WhatsAppIcon } from "@/components/social-icons";

export const metadata: Metadata = {
  ...pageMetadata("Apply to Study Abroad", description, "/apply"),
  title: "Apply to Study Abroad",
  description,
  alternates: { canonical: "/apply" },
};

const assurances = [
  {
    icon: BadgeCheck,
    text: "Expert review by our admissions team",
  },
  {
    icon: Clock,
    text: "Fast response to keep you on schedule",
  },
  {
    icon: ShieldCheck,
    text: "Honest advice — no false promises",
  },
];

export default function ApplyPage() {
  return (
    <>
      <PageHero
        breadcrumb="Apply"
        title="Apply to study abroad"
        description="One form. All the details we need to guide your next step."
      />

      <section className="container-site grid items-start gap-10 py-10 sm:py-16 lg:grid-cols-[0.9fr_2.1fr] lg:gap-12">
        <aside className="max-lg:order-2 lg:sticky lg:top-28">
          <div className="rounded-xl border border-ink/10 bg-cream p-6 text-ink sm:p-8">
            <p className="eyebrow">What to expect</p>
            <h2 className="mt-2.5 text-xl font-bold tracking-tight text-ink">
              Straightforward, human review
            </h2>
            <ul className="mt-5 divide-y divide-ink/10 border-y border-ink/10">
              {assurances.map((item) => (
                <li
                  key={item.text}
                  className="flex items-start gap-3 py-3.5 text-sm leading-relaxed text-ink/85"
                >
                  <item.icon
                    className="mt-0.5 size-4 shrink-0 text-brand"
                    aria-hidden
                  />
                  {item.text}
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                Need help first?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Not sure which course or intake fits your profile? Speak
                directly with our advisers before applying.
              </p>
              <div className="mt-4 flex flex-col items-start gap-1.5 text-sm font-semibold">
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-2.5 text-brand underline-offset-4 hover:underline"
                >
                  <WhatsAppIcon className="size-4 shrink-0" aria-hidden />
                  WhatsApp {site.whatsapp}
                </a>
                <a
                  href={`tel:${site.phones[0].replace(/\s/g, "")}`}
                  className="inline-flex min-h-10 items-center gap-2.5 text-ink underline-offset-4 hover:text-brand hover:underline"
                >
                  <Phone className="size-4 shrink-0 text-brand" aria-hidden />
                  {site.phones[0]}
                </a>
              </div>
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          <ApplicationForm />
          <p className="mx-auto mt-8 max-w-lg text-center text-sm text-muted-foreground">
            Prefer to talk first?{" "}
            <Link
              href="/book-consultation"
              className="font-semibold text-brand underline-offset-4 hover:underline"
            >
              Book a free consultation
            </Link>{" "}
            instead.
          </p>
        </div>
      </section>
    </>
  );
}
