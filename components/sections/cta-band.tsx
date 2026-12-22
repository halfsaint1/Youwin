import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Button } from "../ui/button";
export function CtaBand({
  title = "Start your journey today",
  description = "Expert guidance and clear steps, tailored to you.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="border-t border-ink/10 bg-cream text-ink">
      <div className="container-site flex flex-wrap items-center justify-between gap-8 py-16">
        <div className="max-w-xl">
          <h2 className="text-heading text-ink">{title}</h2>
          <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 max-sm:w-full max-sm:[&>a]:w-full">
          <Button asChild size="lg">
            <Link prefetch={false} href="/apply">
              Apply Now <ArrowUpRight aria-hidden />
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-ink/25 bg-white text-ink hover:border-brand hover:text-brand"
          >
            <Link prefetch={false} href="/book-consultation">
              <CalendarDays aria-hidden />
              Book a Free Consultation
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
