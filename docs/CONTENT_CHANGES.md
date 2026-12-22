# Content Changes

## 21 December 2026

- **Homepage — Hero (`components/sections/hero.tsx`):** Removed the `"Want to study abroad?"` eyebrow line above the main headline at the owner's request and tightened vertical hero height.
- **Homepage — About YouWin (`components/sections/who-we-are.tsx`):** Condensed the two introductory paragraphs into one concise paragraph at the owner's request, preserving the UK and Nigeria offices, the five accredited destinations, and realistic support language without implying guaranteed decisions.
- **Homepage — Services heading (`components/sections/services-grid.tsx`):** Rewrote `"Get Expert Support at Every Stage"` to `"Expert Support at Every Step"` at the owner's request so the heading sits cleanly on two lines, and tightened each row's `"View service details"` link to `"How we help"` (with full service-specific `aria-label` preserved).
- **Homepage — Blog & News heading (`components/sections/blog-preview.tsx`):** Shortened `"Stories, Guides & Immigration Know-How"` (then `"Stories, Guides & Visa Advice"`) to `"Guides & Visa Advice"` at the owner's request so the heading sits cleanly on one line across viewports.
- **CTA Band description (`components/sections/cta-band.tsx`):** Shortened `"We offer expert support, straightforward steps, and tailored solutions to guide you."` to `"Expert guidance and clear steps, tailored to you."` at the owner's request so it sits cleanly on one line.
- **Testimonials (`lib/content.ts`, `components/sections/testimonials-carousel.tsx`, `app/testimonials/page.tsx`):** Rewrote the eight existing student and parent quotes in plain, natural British English (preserving the same eight individuals, roles, destinations, and support facts) and redesigned the homepage testimonial section with a light white-and-cream editorial split without heavy dark-green blocks.
- **Navigation typography (`components/header.tsx`):** Slightly increased the main and mobile navigation font size and bumped weight from medium to semibold at the owner's request.
- **Sitewide palette softening (`app/editorial.css`, `components/footer.tsx`, `components/ui/button.tsx`, `components/sections/cta-band.tsx`, `components/sections/testimonials-carousel.tsx`, `components/book-consultation-form.tsx`, `app/apply/page.tsx`, `app/blog-news/page.tsx`, `app/blog-news/[slug]/page.tsx`):** Replaced heavy bottle-teal blocks (`#102f24` / `#0a241c`) across hero overlays, footer, buttons, CTA band, sidebars, and cards with YouWin's authentic charcoal ink (`#1b1f26`), warm cream (`#f8f9f4`), and restrained brand green (`#2d5a05`).
- **Footer & Contact details (`lib/site.ts`, `components/footer.tsx`):** Updated the Lagos office address to `4, Broad Street, Lagos Island, Lagos, Nigeria.` at the owner's request, set the footer icons to Facebook, X, Instagram, and WhatsApp (X and Instagram await confirmed profile handles), tightened footer menu spacing, arranged "Get in touch" with the Nigeria and UK addresses followed by email and both phone numbers, and replaced the bottom bar utility links (`Apply Now`, `Book a Free Consultation`, `Data enquiries`) with a single `Privacy Policy` link to `/contact#privacy`.
- **Homepage — About YouWin photo caption & actions (`components/sections/who-we-are.tsx`):** Removed `· Minehead, UK` from the About photo caption so the photo label displays `Lagos, Nigeria`, and removed the `"Call us"` link beside `"More About Us"` and `"WhatsApp"` at the owner's request (phone numbers remain in the footer, mobile menu, apply page, and contact page).
- **Contact page (`app/contact/page.tsx`, `components/footer.tsx`, `components/form-utils.tsx`):** Removed the standalone "Data enquiries" section from `/contact` at the owner's request, pointed the footer `Privacy Policy` link to `/contact`, and updated the inline form note link to `mailto:hello@youwinconsult.com`.
- **FAQ heading (`components/sections/faq.tsx`):** Tightened `"Find answers to our most common questions."` to `"Answers to your common questions"` at the owner's request so the heading sits cleanly on two lines across viewports.
- **UK University Partners (`lib/destination-guides.ts`):** At the owner's request, removed University of Glasgow and University of Leeds, replaced them in the featured UK partner logos with Robert Gordon University and University of Worcester, and moved University of South Wales into the visible top eight logos.
- **Testimonials (`lib/content.ts`):** Updated `"Blessing Chukwu"` to `"Blessing Johnson"` at the owner's request.
- **Blog & News guides (`lib/post-*.ts`, `public/images/generated/blog/*.webp`):** Edited all six study abroad guides for natural British English voice, varied sentence rhythm, and zero AI clichés while preserving all slugs, dates, authors, official government source links, and verified 2026/27 fees and timelines; regenerated all six featured blog images via Nano Banana 3 as unstyled 35mm documentary-style scenes across distinct locations (UK campus, Lagos home, busy university library, Canadian campus, campus café, and Lagos Island office).
- **Secondary phone number (`lib/site.ts`):** Updated the secondary phone number from `+234 806 701 6166` to the UK number `+44 7345 022194` at the owner's request (updates the footer, contact page, and blog post contact strip automatically; primary phone and WhatsApp remain `+234 816 797 2108`).

## Additional changes in the modernisation

| Area | Previous wording or behaviour | Update and reason |
| --- | --- | --- |
| Homepage | “Who We Are” and About copy | Kept the section label, made “About YouWin” the heading and placed Lagos and Minehead with the photo. “Call us” and “WhatsApp” identify the two direct actions. |
| Services | Generic “Learn more” links | “View service details” describes the destination. |
| Roadmap | “Secure Your Admission” and “Get Your Visa Approved” | “Apply for Admission” and “Prepare Your Visa Application” describe work the team can support. Qualified the CAS reference and clarified that travel planning happens before arrival. |
| FAQ | Asked visitors to enquire about possible first meeting fees | Matched the free first consultation advertised on the booking page. Confirm the offer periodically. |
| Consultation | “Confirm booking” and apparent instant confirmation | Submission requests a preferred time. Staff confirmation is still required. Calendar copy indicates a tentative appointment. |
| Forms | Inconsistent help, rejection and confirmation text | Explained required fields, delivery by email, duplicate requests, expired times, retry and data enquiries. |
| Destinations and articles | Historical advice could appear current | Added official source links. Existing article text, dates, authors and slugs stay intact. |
| Testimonials | Generated headshots and printed star ratings | Removed unverified identity and rating signals. Preserved the eight quotations and their attribution. |
| Blog newsletter | A mail link suggested a successful subscription | The visitor is told to send the email draft. There is no automatic subscription service. |
| Footer | Shortened business name and inactive social links | Used the full name, retained configured channels, added a data enquiries link and removed empty destinations. |

The owner confirmed the deployed phone and two offices. The old checkout's conflicting information was superseded by the upstream revision before the redesign.

## Typography

Unified headings, quotations, navigation, buttons and body text in the logo’s DM Sans family. No wording changes.
