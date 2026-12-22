import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { destinationGuides } from "@/lib/destination-guides";
export function Destinations({ full = false }: { full?: boolean }) {
  return (
    <section className="bg-cream">
      <div className="container-site section-pad">
        {!full && (
          <div className="flex flex-wrap items-end justify-between mb-9 gap-3">
            <div>
              <h2 className="text-heading">Popular Destinations</h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Explore our top study destinations and open doors to new
                opportunities for your future.
              </p>
            </div>
            <Link className="inline-action" href="/destinations">
              All destinations <ArrowRight size={18} />
            </Link>
          </div>
        )}
        <div className="grid gap-4 md:grid-cols-6">
          {destinationGuides.map((d, i) => (
            <Link
              className={
                "group relative isolate overflow-hidden rounded-lg text-white flex flex-col justify-end p-5 lg:p-8 min-h-56 " +
                (i < 2
                  ? "md:col-span-3 lg:min-h-80"
                  : "md:col-span-2 md:min-h-72")
              }
              key={d.slug}
              href={"/destinations/" + d.slug}
            >
              <Image
                src={d.image}
                alt={d.imageAlt}
                fill
                sizes="(max-width:767px) 100vw, 50vw"
                priority={full && i === 0}
                className="-z-20 object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.035]"
              />
              <span className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/45 to-black/5" />
              <span className="flex justify-between items-center gap-3 text-2xl lg:text-3xl font-bold tracking-tight">
                {d.name}
                <ArrowUpRight className="shrink-0" aria-hidden />
              </span>
              {full && (
                <span className="mt-3 text-sm leading-relaxed">
                  {d.summary}
                </span>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
