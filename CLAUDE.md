# fccpa: forestcity.pro website

Live website for forestcity.pro (Forest City AI, CPA and Consulting), hosted on Cloudflare since November 28, 2026. forestcitycpa.com and www redirect to forestcity.pro/cpa through a Cloudflare redirect rule. Current progress and next steps are in `STATUS.md`; setup details are in `README.md`.

## Standing rules

- **Pushing to `main` publishes the live site** within about 2 minutes. Build and check changes locally first, show Matt a preview or screenshot, and get his approval before pushing any visible change.
- **Never commit client files.** Client work goes in `deliverables/`, which is excluded from git via `.git/info/exclude`. Do not add client names, financials or documents to this repo.
- **Do not change site copy, claims, prices or credentials** (licenses, RamseyTrusted, referral rewards, service descriptions) without Matt's approval. Do not add promises such as response times.
- No em dashes in any text written for Matt or the site.
- Always respond to Matt in as succinct terms as possible.
- **Every page must work well on phones, tablets and desktop browsers.** Before publishing any change, check the affected pages at about 390px (phone), 768px (tablet) and 1280px (desktop): no sideways scrolling, readable text, tappable buttons and properly sized images. This applies to existing pages too; fix issues found on already published pages (with Matt's approval for visible changes).

## How the site is built and hosted

- Code is in `apps/web` (React + Vite + Tailwind). Build: `npm run build` from `apps/web`, output `dist`.
- Hosting is a **Cloudflare Worker named `fccpa`** with static assets, configured by `apps/web/wrangler.jsonc` (not Cloudflare Pages). Cloudflare build settings: root `apps/web`, build `npm run build`, deploy `npx wrangler deploy`, `NODE_VERSION=22`. Test address: fccpa.little-tree-5bd8.workers.dev.
- Cloudflare runs `npm ci`, so `package-lock.json` must stay in sync with `package.json`. After changing dependencies, verify `npm ci && npm run build` in a fresh clone before pushing.
- Redirects are in `apps/web/public/_redirects`; the sitemap is `apps/web/public/sitemap.xml`. Images are local in `apps/web/public/images`; do not link to Hostinger image URLs.

## Forms

- Forms are switched off: `FORMS_ENABLED = false` in `apps/web/src/lib/siteConfig.js` shows email and booking buttons (`FormFallback`) instead.
- To turn them on: verify Resend for `send.forestcity.pro`, then convert `apps/web/functions/api/submit.js` (written as a Pages Function, not used by the Worker) into the Worker setup, set `RESEND_API_KEY` and `MAIL_FROM`, and flip the flag.

## Updating the site

Matt asks for changes in plain English. Make the change in `apps/web`, run `npm run build`, check the affected pages in a browser (deep links included), show Matt a screenshot or summary, then commit and push after his approval. Confirm the live result at https://forestcity.pro afterward. Keep `public/sitemap.xml` current when pages are added or removed.

## History

The site was exported from Hostinger Horizons on November 4, 2026 and rebuilt here; Horizons is cancelled. Edits made in Horizons after that export were not merged; Matt saved a final Horizons export to Box. Merge from it only if Matt asks.

## DNS

Both domains are registered at Hostinger (paid through June 2028) with DNS on Cloudflare. forestcity.pro and www are attached to the `fccpa` Worker as custom domains. Keep the Google Workspace email records (MX smtp.google.com, SPF, google._domainkey DKIM, _dmarc) unchanged, and keep `records` (Vercel) and `portal` (Fly.io) as DNS only. Crawler Hints is on.
