import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/lib/site";
export function PageHero({
  title,
  description,
  breadcrumb,
}: {
  title: string;
  description?: string;
  breadcrumb: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: breadcrumb },
    ],
  };
  return (
    <section className="border-b border-ink/10 bg-cream">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="container-site py-11 sm:py-16">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold uppercase tracking-[0.12em] text-brand"
        >
          <span aria-hidden className="h-0.5 w-6 shrink-0 bg-brand" />
          <Link href="/" className="shrink-0 whitespace-nowrap hover:underline underline-offset-4">
            Home
          </Link>
          <ChevronRight size={13} className="shrink-0 text-muted-foreground" aria-hidden />
          <span aria-current="page" className="text-muted-foreground">
            {breadcrumb}
          </span>
        </nav>
        <h1 className="mt-5 max-w-4xl text-ink">{title}</h1>
        {description && (
          <p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
