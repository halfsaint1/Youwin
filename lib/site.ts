const primaryPhone = "+234 816 797 2108";
export const site = {
  name: "YouWin Educational Consulting",
  shortName: "YouWin",
  url: "https://youwinconsult.com",
  tagline: "Expert Guidance for Your Global Education Journey",
  description:
    "YouWin Educational Consulting is an education consultancy with offices in the UK and Nigeria, helping Nigerian students secure admissions, visas, and scholarships at top universities in the UK, Ireland, the USA, Canada, and Australia.",
  address: {
    street: "4, Broad Street",
    locality: "Lagos Island",
    region: "Lagos",
    country: "Nigeria",
    full: "4, Broad Street, Lagos Island, Lagos, Nigeria.",
  },
  addressUK: {
    street: "6 Parkland Rise",
    locality: "Minehead",
    country: "United Kingdom",
    full: "6 Parkland Rise, Minehead, UK",
  },
  phones: [primaryPhone, "+44 7345 022194"],
  whatsapp: primaryPhone,
  whatsappHref: "https://wa.me/" + primaryPhone.replace(/\D/g, ""),
  email: "hello@youwinconsult.com",
  formsEmail: "form@youwinconsult.com",
  social: {
    facebook: "https://www.facebook.com/youwinconsult/",
    x: "https://x.com",
    instagram: "https://www.instagram.com",
  },
  offices: ["UK", "Nigeria"],
} as const;

export const nav = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog & News", href: "/blog-news" },
  { label: "Contact", href: "/contact" },
] as const;

export const studyAbroadNav = [
  {
    label: "United Kingdom",
    href: "/destinations/united-kingdom",
    flag: "/images/flags/united-kingdom.png",
  },
  {
    label: "Ireland",
    href: "/destinations/ireland",
    flag: "/images/flags/ireland.png",
  },
  {
    label: "United States",
    href: "/destinations/usa",
    flag: "/images/flags/usa.png",
  },
  {
    label: "Canada",
    href: "/destinations/canada",
    flag: "/images/flags/canada.png",
  },
  {
    label: "Australia",
    href: "/destinations/australia",
    flag: "/images/flags/australia.png",
  },
] as const;
