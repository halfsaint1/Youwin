# YouWin Educational Consulting

Next.js 15 App Router, React 19, TypeScript and Tailwind 4. React Hook Form uses shared Zod validation. Three JSON routes deliver through server-side Nodemailer. No database or paid integration is required. See [project status](docs/PROJECT_STATUS.md).

## Local work

Use a maintained Node version with built-in TypeScript stripping for tests. The verification environment used Node 26.13.1, npm and installed Google Chrome. From the project root run `npm ci`, then `npm run dev`. Visit [localhost](http://localhost:3000). Use only dummy mail settings and synthetic data for development. Never commit .env.local or send test enquiries to the business inbox.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm run test:browser
npm run test:pages
npm audit
```

The browser suites start their own production processes with loopback SMTP and temporary ports. They require a completed build and Chrome. Set CHROME_CHANNEL for another installed Playwright Chromium channel. Use `npm start` to serve the default build. For a separate preview set YOUWIN_PREVIEW_BUILD to 1 for both build and start. This uses .next-preview so rebuilding .next leaves the preview intact.

## Configuration

- Update contact details in lib/site.ts. Edit copy in lib/content.ts, guide data in lib/destination-guides.ts and articles via lib/posts. Record changes in [the content log](docs/CONTENT_CHANGES.md).
- Supply SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS and SMTP_FROM on the server only. See .env.example for names. Use an authorised sender with port 587 and required STARTTLS or implicit TLS on 465. All three messages go to site.formsEmail and use the enquirer's address for replies. SMTP acceptance cannot guarantee inbox placement.
- Only configure TRUSTED_CLIENT_IP_HEADER if the edge proxy strips incoming values and sets the real client address. Enforce limits at the edge across replicas. In-memory counters reset on restart.
- Booking preferences follow lib/booking.ts. Staff must confirm by email. The newsletter on Blog & News opens a draft in the visitor's email client.
- No analytics provider is configured. If later approved, measure action names and public page paths only. Never include field values, query strings, identifiers or message contents.

## Release and rollback

1. Obtain release authorisation and close the [business review](docs/BUSINESS_INFORMATION_REVIEW.md). Review the branch diff including untracked assets. Save the current production release ID, environment configuration references and routing rules.
2. Build from a reviewed revision with the lockfile and the standard output directory. Stage on a Node-capable host with a test mail sink. Run the checks above. Verify the apex host, www redirect, sitemap, caching, headers, contact links and mobile layouts behind the actual proxy.
3. After approval promote the tested artefact with production secrets from the host. Smoke-test public GETs, redirects and logs. Confirm email operation only through the approved business process. Do not submit test records to production.
4. If checks regress, restore the previous deployment and its environment and host rules, invalidate stale HTML, then recheck the same paths. No schema migration is required. Reconcile pending email requests with staff to avoid duplicates.
