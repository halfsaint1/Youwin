"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "../ui/button";
const photographs = [
  ["hero-student-campus", "Student holding her books on campus"],
  ["hero-graduate-campus", "Graduate holding his degree folder on campus"],
  [
    "hero-campus-walkway",
    "Postgraduate student holding books on a university walkway",
  ],
];
export function Hero() {
  const [index, setIndex] = useState(0);
  const [src, alt] = photographs[index];
  const move = (delta: number) =>
    setIndex((i) => (i + delta + photographs.length) % photographs.length);
  return (
    <section
      className="opening relative isolate text-white overflow-hidden"
      aria-label="Study abroad"
    >
      <div className="campus" data-photo={index}>
        <Image
          src={"/images/" + src + ".jpg"}
          fill
          priority
          sizes="(max-width:700px) 100vw, 79vw"
          alt={alt}
          className="object-cover"
        />
      </div>
      <div className="container-site">
        <div className="opening-copy">
          <h1>
            Unlock Your Future{" "}
            <em className="block text-lime">Beyond Borders</em>
          </h1>
          <p className="mt-6 max-w-[31rem] text-base sm:text-[1.125rem] leading-[1.62] text-pretty">
            You can count on us for expert advice, visa support, and a clear
            path to studying abroad. We’re here to help you reach your goal of
            studying overseas.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Button asChild variant="accent" size="lg">
              <Link prefetch={false} href="/apply">
                Apply Now <ArrowUpRight aria-hidden />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/75 text-white hover:bg-white hover:text-ink hover:border-white"
            >
              <Link href="/services">Explore Our Services</Link>
            </Button>
          </div>
        </div>
        <div className="photo-nav" role="group" aria-label="Campus photographs">
          <span aria-live="polite" className="sr-only">
            {alt}
          </span>
          <button onClick={() => move(-1)} aria-label="Previous photograph">
            <ArrowLeft />
          </button>
          <button onClick={() => move(1)} aria-label="Next photograph">
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
