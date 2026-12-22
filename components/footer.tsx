import Link from "next/link";
import { nav, site, studyAbroadNav } from "@/lib/site";
import {
  FacebookIcon,
  InstagramIcon,
  WhatsAppIcon,
  XIcon,
} from "./social-icons";
import { Wordmark } from "./wordmark";

const columns = [
  { title: "YouWin", links: nav },
  { title: "Study Abroad", links: studyAbroadNav },
];
const contacts = [
  { icon: FacebookIcon, label: "Facebook", href: site.social.facebook },
  { icon: XIcon, label: "X", href: site.social.x },
  { icon: InstagramIcon, label: "Instagram", href: site.social.instagram },
  { icon: WhatsAppIcon, label: "WhatsApp", href: site.whatsappHref },
];
export function Footer() {
  return (
    <footer className="footer-surface text-sm text-white/90">
      <div className="container-site relative z-10">
        <div className="grid grid-cols-2 gap-x-8 gap-y-9 pt-12 pb-10 lg:flex lg:items-start lg:justify-between lg:gap-10 lg:py-14">
          <div className="col-span-2 lg:max-w-[19rem] xl:max-w-[24rem]">
            <Link className="inline-block" href="/">
              <Wordmark inverse />
            </Link>
            <p className="mt-4 leading-6 text-[#b8c0c8] max-w-md">
              {site.description}
            </p>
            <ul
              className="flex flex-wrap gap-3 mt-5"
              aria-label="Social channels"
            >
              {contacts.map((c) => (
                <li key={c.label}>
                  <a
                    data-icon
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={c.label}
                    className="size-11 grid place-items-center rounded-full border border-white/30 text-white hover:bg-lime hover:text-ink"
                  >
                    <c.icon className="size-[18px]" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {columns.map((group) => (
            <nav
              key={group.title}
              aria-label={group.title}
              className="lg:shrink-0"
            >
              <h2 className="font-semibold text-base mb-2.5 text-white">
                {group.title}
              </h2>
              <ul className="space-y-0.5">
                {group.links.map((item) => (
                  <li key={item.href}>
                    <Link
                      className="inline-flex items-center min-h-8 py-1 lg:whitespace-nowrap hover:text-lime"
                      href={item.href}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 lg:max-w-[19rem]">
            <h2 className="font-semibold text-base text-white mb-2.5">
              Get in touch
            </h2>
            <address className="not-italic text-[#b8c0c8] leading-6 grid gap-1.5">
              <p>{site.address.full}</p>
              <p>{site.addressUK.full}</p>
            </address>
            <div className="mt-2.5 flex flex-col items-start">
              <a
                className="break-all hover:text-lime"
                href={"mailto:" + site.email}
              >
                {site.email}
              </a>
              {site.phones.map((p) => (
                <a
                  className="hover:text-lime"
                  key={p}
                  href={"tel:" + p.replaceAll(" ", "")}
                >
                  {p}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 py-4 border-t border-white/10 text-[.825rem]">
          <span className="mr-auto max-md:w-full py-1 text-white/65">
            © {new Date().getFullYear()} {site.name}
          </span>
          <Link
            className="inline-flex items-center min-h-8 py-1 hover:text-lime"
            href="/contact"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
