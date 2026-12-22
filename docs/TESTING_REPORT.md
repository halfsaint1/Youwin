# Verification · 21 December 2026

Windows, Node 26.13.1, local Next production server and installed Chrome. Playwright tests use synthetic values and a fresh SMTP sink on loopback. Access to the real business inbox was neither used nor tested.

| Check | Scope | Result |
| --- | --- | --- |
| npm run lint and npm run typecheck | ESLint and TypeScript | Passed |
| npm test | Lagos date boundaries, invalid dates, opening hours, two-hour lead time, 21-day window | 2 passed |
| npm run build | Production build, static HTML, three dynamic form routes | Passed, 29 generated entries |
| npm run test:browser | Keyboard menus, Escape, country list, mobile navigation, About links, manual carousels, six service links, article filter and navigation, partner list and FAQ | Passed |
| Same suite | All three forms, errors, loading, local SMTP receipt, duplicate prevention, forced contact failure and retry, editing the preferred time, tentative calendar file, stale dates, concurrent requests, cross-origin request, honeypot, invalid phone, oversized body and throttling | Passed |
| npm run test:pages | 20 sitemap paths, 138 internal destinations and fragments, headers, metadata, image decoding, contact links, 404 and three 308s | Passed |
| Responsive and axe | 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. Automated WCAG A/AA rules through 2.2 at 390 and 1440 | No horizontal overflow or reported axe violations |

The expected negative SMTP case emits one generic failure message. Node reports a module detection warning for the TypeScript booking import. Neither includes applicant data.

## Visual review

Live and local full-page captures cover 20 routes at 390, 768 and 1440 pixels, with reduced motion. The live baseline was scrolled to reveal deferred sections. Compared page hierarchies and inspected the updated homepage, About photograph, contact actions and footer at all three sizes. Reviewed header navigation, heading wraps, student face placement, gutters and form controls.

An earlier test found small contact targets and narrow overflow. Revised spacing and wrapping. The latest About link initially failed the accessible name test because it omitted “us”. Its accessible label now starts with “Call us”. A stalled 828px image conversion affected the US guide tablet capture. Pre-sized country images now bypass on-demand processing for guide headers. Added regression checks for the labelled About links and rendered country photographs.

## Limits

Chrome emulation cannot establish behaviour on every device. Physical iOS and Android, Safari, Firefox, screen readers, high zoom, actual mailbox delivery, institutional approvals, live calendar capacity, real-user performance and production proxy behaviour still need separate verification. Automated scans cannot establish full WCAG conformance.
