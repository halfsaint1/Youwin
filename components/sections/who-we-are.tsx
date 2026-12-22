import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/social-icons";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const highlights = [
  "Personalized Study Abroad Planning",
  "University & Course Selection Support",
  "Visa Assistance",
  "Post-arrival Support",
];

export function WhoWeAre() {
  return (
    <section
      aria-labelledby="about-youwin"
      className="container-site grid gap-9 section-pad items-center lg:grid-cols-[1.04fr_1fr] lg:gap-14 xl:gap-20"
    >
      <figure className="relative">
        <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-[1.06] rounded-lg overflow-hidden bg-cream">
          <Image
            fill
            src="/images/about-office-meeting.jpg"
            alt="An adviser and student discussing study abroad options together at a desk"
            className="object-cover object-[50%_43%]"
            sizes="(max-width:1023px) 94vw,46vw"
          />
        </div>
        <figcaption className="absolute bottom-0 left-0 max-w-[calc(100%-0.75rem)] flex items-center gap-2 bg-white pt-3 pr-4 rounded-tr-lg text-xs font-medium sm:pt-4 sm:pr-5 sm:text-sm">
          <MapPin size={17} className="text-brand shrink-0" aria-hidden />
          {site.address.region}, Nigeria
        </figcaption>
      </figure>
      <div>
        <p className="eyebrow">Who We Are</p>
        <h2 className="text-heading mt-3" id="about-youwin">
          About <em className="text-brand">YouWin</em>
        </h2>
        <p className="mt-5 text-[1.05rem] leading-[1.7] max-w-xl text-muted-foreground">
          With offices in the UK and Nigeria, YouWin helps Nigerian students
          apply to accredited universities in the UK, Ireland, the USA, Canada,
          and Australia — with clear, detail-focused support from your first
          consultation to admission and visa application.
        </p>
        <ul className="my-7 grid sm:grid-cols-2 gap-x-6 gap-y-4 border-y py-6">
          {highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-[.95rem] font-semibold"
            >
              <Check
                aria-hidden
                size={19}
                strokeWidth={2.2}
                className="text-brand shrink-0 mt-0.5"
              />
              {item}
            </li>
          ))}
        </ul>
        <div className="flex items-center flex-wrap gap-x-6 gap-y-3">
          <Button asChild size="lg">
            <Link href="/about">
              More About Us <ArrowUpRight />
            </Link>
          </Button>
          <a
            className="inline-action text-sm"
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
