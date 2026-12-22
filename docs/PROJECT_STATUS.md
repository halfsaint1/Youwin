# YouWin handover · 21 December 2026

**Local review build. No production deployment.** Changes are in the working tree of codex/youwin-modernisation, based on upstream 776217d. Local main was left in place. Review modified and untracked files together, including the workspace photography.

## Experience

- Home, About and Services use the refreshed web logo, student-led imagery, clearer calls to action and a quieter hierarchy. The About YouWin section pairs the adviser image with service highlights and phone and WhatsApp links. The dark footer groups destinations, offices and direct actions.
- The destinations index and five country guides share licensed city photographs, country links, readable programme details and a stationary, expandable university list.
- Testimonials retain eight quotations without artificial portraits or star scores. Blog & News and all six articles retain the original URLs, authors and dates, with topic filters, reading layouts and source links.
- Application, consultation and contact keep their email routes. Shared validation, submission errors and explicit success states support recovery. Preferred times use Lagos hours, two hours' notice, 30-minute slots and a 21-day window. Monday to Friday runs from 09:00 to 19:00, Saturday from 10:00 to 14:00. Closed Sunday. Staff confirm requests manually.
- [Design system](DESIGN_SYSTEM.md) · [Asset register](ASSET_REGISTER.md) · [Content changes](CONTENT_CHANGES.md) · [Research](COMPETITIVE_RESEARCH.md) · [Initial audit](WEBSITE_AUDIT.md) · [Plan](MODERNISATION_PLAN.md)

## Verification

The production build, lint, type checks, two booking tests and both browser suites passed. The final run checked all 20 public routes and 138 internal links and fragments across nine widths. No automated accessibility violations were reported at the two scanned widths. Test mail stayed on loopback. See [test coverage](TESTING_REPORT.md), [performance measurements](PERFORMANCE_REPORT.md) and [SEO comparison](SEO_AUDIT.md). The screenshot gallery is supplied separately to avoid placing the audit images on the public site.

## Security and release

The initial production dependency audit reported eight issues including one critical. Next.js, React, Nodemailer and other dependencies were updated. The latest full and production npm audits reported zero known vulnerabilities. Recheck the lockfile at release.

The API accepts JSON, rejects cross-site browser requests, enforces a 24 KiB limit, validates on the server and checks a honeypot. In-memory counters use hashed keys. The current ten-minute limits are 300 requests per running instance of the handler, 20 per client when trusted proxy support is enabled and six per email. A two-minute duplicate check covers matching messages. Failed delivery permits a retry. The app logs a generic error without the submitted details.

Per-process controls cannot enforce shared limits across replicas. Configure edge protection before scaling. Review the inline script and style allowances in the content security policy before adding third-party code. No tracking provider was added. Verify production secrets, mail routing, DNS, HTTPS, the proxy and cache rules separately.

**Before launch** review [business claims, permissions and privacy](BUSINESS_INFORMATION_REVIEW.md), close performance and device testing gaps, and approve the release explicitly. Follow the [deployment and rollback instructions](../README.md#release-and-rollback).
