# Mobile Lighthouse · 21 December 2026

Chrome, simulated mobile throttling. Each row represents one lab run. The live site uses its production host and the preview uses a local production build. They differ in network, compression and caching. The CPU benchmark varied substantially on this workstation. These numbers cannot establish changes in field performance.

## Alternating runs

Each live page was measured immediately before its local equivalent to reduce the time gap. The engineering targets were 90 for performance and 95 for accessibility. Performance fell short in local testing. All three local pages exceeded the accessibility target and scored 100 for SEO.

| Page | Performance | Accessibility | SEO | LCP (s) | CLS | TBT (ms) | kB | CPU index |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home · live | 79 | 96 | 100 | 2.56 | 0.000 | 707 | 602 | 435 |
| Home · local | 74 | 100 | 100 | 1.69 | 0.000 | 1468 | 681 | 710 |
| Apply · live | 86 | 100 | 100 | 1.30 | 0.000 | 565 | 355 | 781 |
| Apply · local | 78 | 100 | 100 | 0.92 | 0.037 | 1047 | 371 | 484 |
| Consultation · live | 64 | 87 | 100 | 3.37 | 0.000 | 1904 | 522 | 609 |
| Consultation · local | 73 | 100 | 100 | 0.92 | 0.000 | 1881 | 380 | 573 |

## Original baseline and first measurements of the final build

| Page | Performance | Accessibility | SEO | LCP (s) | CLS | TBT (ms) | kB | CPU index |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home · live | 95 | 96 | 100 | 2.50 | 0.000 | 151 | 602 | 1816 |
| Home · local | 72 | 100 | 100 | 3.07 | 0.000 | 928 | 681 | 422 |
| Apply · live | 100 | 100 | 100 | 1.34 | 0.000 | 91 | 355 | 1692 |
| Apply · local | 72 | 100 | 100 | 0.95 | 0.000 | 1979 | 371 | 756 |
| Consultation · live | 87 | 87 | 100 | 3.35 | 0.000 | 273 | 523 | 2000 |
| Consultation · local | 84 | 100 | 100 | 0.93 | 0.000 | 664 | 380 | 627 |

## Interpretation

Largest contentful paint (LCP) measures when the largest visible item appeared. Cumulative layout shift (CLS) measures unexpected movement. Total blocking time (TBT) measures long tasks during load. It is a lab diagnostic. Interaction to Next Paint requires separate interaction or field measurement. The CPU index is Lighthouse’s environment benchmark. Higher values indicate a faster run environment.

The first-load application bundle dropped from 262 kB in an intermediate build to 165 kB in the final Next build. Consultation starts at 174 kB and home at 154 kB. Form markup renders immediately and client validation loads on focus or submission. SMTP routes validate independently. Local fonts, on-demand slides, responsive WebP country sizes and removal of the animation dependency reduce avoidable work.

The home transfer rose relative to the live baseline. Profile the first photo and below-fold image requests, shared React hydration and navigation scripts on a production-equivalent host. Repeat at least three cold runs per route on an idle machine and compare medians. Check LCP, CLS and interaction latency on physical phones before treating these results as release evidence.
