# Search visibility · 21 December 2026

[Page inventory](seo-inventory.json) compares the production sitemap with the local build. All 20 paths returned 200. All 20 titles, descriptions and canonicals matched, including the six dated articles and five countries. The home H1 has a different line break. Text is unchanged. The earlier checkout is excluded from the baseline.

- Open Graph addresses now identify the page on the eight non-home index and form routes and six articles. Home and the five country guides already used the right URL. Check production social preview caches after release.
- EducationalOrganization, LocalBusiness and WebSite data are retained. Removed an unsupported price range. Booking gained breadcrumb markup. Keep names, office data and phone links consistent with lib/site.ts. No self-awarded review schema.
- Static sitemap entries no longer receive an artificial new modification time on every build. Article modification dates follow article data. Revisit the country guide date on substantive revisions.
- robots.txt permits public paths and disallows /api/. Form responses also use noindex and no-store headers. The missing-page test expects HTTP 404.
- Both production hostnames answered 200 during the audit. The local www host test returned 308 to the equivalent apex URL. Check proxy redirect order before publication, especially if the host already directs the apex to www.

## Permanent redirects

| Old path under /blog-news/ | Retained target under /blog-news/ |
| --- | --- |
| scholarships-international-students-guide | scholarships-for-nigerian-students-study-abroad |
| uk-student-visa-guide-nigerian-students | uk-student-visa-requirements-nigeria |
| top-10-tips-studying-abroad-2025 | study-in-uk-from-nigeria |

The page tests check internal destinations, fragments, one H1, metadata, image loading, alt attributes and parseable JSON-LD. Search Console, backlinks, indexing, structured data eligibility and ranking changes were not measured. No tracking service was connected.
