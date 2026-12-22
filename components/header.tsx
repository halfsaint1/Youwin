"use client";
import Link from "next/link";
import { Wordmark } from "./wordmark";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import { ArrowUpRight, ChevronDown, Menu, Phone } from "lucide-react";
import { nav, studyAbroadNav, site } from "@/lib/site";
import { WhatsAppIcon } from "./social-icons";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetDescription,
  SheetTrigger,
} from "./ui/sheet";

function DestinationsMenu({ mobile = false }: { mobile?: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = mobile ? "mobile-countries" : "countries";
  return (
    <div
      className="relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          e.stopPropagation();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        type="button"
        className={
          mobile
            ? "nav-link flex w-full items-center justify-between py-3.5 text-[1.12rem] font-semibold text-ink"
            : "nav-link flex items-center gap-1.5 whitespace-nowrap"
        }
        ref={trigger}
        aria-controls={id}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        aria-current={path.startsWith("/destinations") ? "true" : undefined}
      >
        Study Abroad{" "}
        <ChevronDown
          size={15}
          className={`transition-transform duration-200 ${open ? "rotate-180 text-brand" : "text-muted-foreground"}`}
          aria-hidden
        />
      </button>
      <div
        id={id}
        hidden={!open}
        className={
          mobile
            ? "mb-2 space-y-1 rounded-xl bg-cream/80 p-2"
            : "bg-white/98 backdrop-blur-md lg:absolute lg:top-[calc(100%+0.5rem)] lg:-left-4 lg:w-72 lg:rounded-2xl lg:border lg:border-ink/10 lg:p-2 lg:shadow-[0_22px_50px_-14px_rgba(16,47,36,0.2)]"
        }
      >
        {!mobile && (
          <p className="px-3 pt-2 pb-1.5 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
            Study Destinations
          </p>
        )}
        {studyAbroadNav.map((d) => (
          <Link
            className="group flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-[0.92rem] font-medium text-ink transition-colors hover:bg-cream hover:text-brand aria-current:bg-brand-soft aria-current:font-semibold aria-current:text-brand"
            key={d.href}
            aria-current={path === d.href ? "page" : undefined}
            href={d.href}
            onClick={() => setOpen(false)}
          >
            <span className="flex items-center gap-3">
              <Image
                src={d.flag}
                width={24}
                height={16}
                alt=""
                className="h-4 w-6 rounded-[3px] object-cover ring-1 ring-ink/10"
              />
              {d.label}
            </span>
            <ArrowUpRight
              size={15}
              className="text-muted-foreground/60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
              aria-hidden
            />
          </Link>
        ))}
        <div className="mt-1.5 border-t border-ink/8 pt-1.5">
          <Link
            className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-brand-soft/70"
            href="/destinations"
            onClick={() => setOpen(false)}
          >
            All destinations <ArrowUpRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const wide = matchMedia("(min-width:1024px)");
    const close = () => {
      if (wide.matches) setOpen(false);
    };
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const links = nav.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={
        path === href
          ? "page"
          : path.startsWith(href + "/")
            ? "true"
            : undefined
      }
      className="nav-link whitespace-nowrap"
    >
      {label}
    </Link>
  ));

  const bookDesktop = (
    <Button asChild className="whitespace-nowrap lg:px-4 xl:px-5">
      <Link prefetch={false} href="/book-consultation">
        Book Free Consultation <ArrowUpRight aria-hidden />
      </Link>
    </Button>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-ink/8 bg-white/92 backdrop-blur-md supports-[backdrop-filter]:bg-white/85">
      <div className="container-site flex h-[74px] items-center justify-between gap-4 lg:h-[86px]">
        <Link href="/" className="shrink-0">
          <Wordmark />
        </Link>

        <nav
          className="hidden lg:flex items-center lg:gap-4 xl:gap-7 2xl:gap-8 lg:text-[0.94rem] xl:text-[1.04rem] font-semibold tracking-[-0.015em] text-ink"
          aria-label="Main"
        >
          <DestinationsMenu key={path} />
          {links}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">{bookDesktop}</div>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                className="grid size-11 place-items-center rounded-full border border-ink/12 bg-cream/70 text-ink transition-colors hover:border-brand/30 hover:bg-brand-soft/60 hover:text-brand lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" aria-hidden />
              </button>
            </SheetTrigger>
            <SheetContent className="overflow-y-auto px-6 py-7">
              <SheetTitle>
                <Wordmark />
              </SheetTitle>
              <SheetDescription className="sr-only">
                Site navigation
              </SheetDescription>
              <div
                className="flex flex-1 flex-col justify-between"
                onClick={(e) => {
                  if ((e.target as Element).closest("a")) setOpen(false);
                }}
              >
                <nav
                  className="mt-7 grid divide-y divide-ink/8 border-y border-ink/8 text-[1.12rem] font-semibold text-ink"
                  aria-label="Mobile"
                >
                  <DestinationsMenu mobile />
                  {links}
                </nav>

                <div className="mt-7 space-y-4">
                  <div className="grid gap-2.5">
                    <Button asChild size="lg">
                      <Link prefetch={false} href="/book-consultation">
                        Book Free Consultation{" "}
                        <ArrowUpRight className="size-4" aria-hidden />
                      </Link>
                    </Button>
                    <Button variant="outline" size="lg" asChild>
                      <Link prefetch={false} href="/apply">
                        Apply Now
                      </Link>
                    </Button>
                  </div>

                  <div className="rounded-2xl border border-ink/8 bg-cream p-4">
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      Speak with an adviser
                    </p>
                    <div className="mt-2.5 grid gap-1.5 text-sm font-semibold">
                      <a
                        className="flex min-h-11 items-center gap-2.5 rounded-lg px-2 text-brand transition-colors hover:bg-brand-soft/60"
                        href={site.whatsappHref}
                      >
                        <WhatsAppIcon className="size-4 shrink-0" aria-hidden />
                        WhatsApp {site.whatsapp}
                      </a>
                      <a
                        className="flex min-h-11 items-center gap-2.5 rounded-lg px-2 text-ink transition-colors hover:bg-white"
                        href={"tel:" + site.phones[0].replaceAll(" ", "")}
                      >
                        <Phone
                          className="size-4 shrink-0 text-brand"
                          aria-hidden
                        />
                        {site.phones[0]}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
