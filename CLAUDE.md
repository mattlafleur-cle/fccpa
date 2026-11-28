# fccpa: forestcity.pro website

Static rebuild of forestcity.pro (Forest City AI, CPA and Consulting), moved off Hostinger Horizons. forestcitycpa.com redirects to forestcity.pro/cpa. Current progress and next steps are in `STATUS.md`; setup details are in `README.md`.

## Standing rules

- **Pushing to `main` deploys.** Cloudflare builds and publishes every push to `main`. Once the domain points at Cloudflare, that is the live public site. Build and check changes locally before pushing, and confirm with Matt before publishing visible content changes.
- **Never commit client files.** Client work goes in `deliverables/`, which is excluded from git via `.git/info/exclude`. Do not add client names, financials or documents to this repo.
- **Do not change site copy, claims, prices or credentials** (licenses, RamseyTrusted, referral rewards, service descriptions) without Matt's approval. Do not add promises such as response times.
- No em dashes in any text written for Matt or the site.
- Always respond to Matt in as succinct terms as possible.

## How the site is built and hosted

- Code is in `apps/web` (React + Vite + Tailwind). Build: `npm run build` from `apps/web`, output `dist`.
- Hosting is a **Cloudflare Worker named `fccpa`** with static assets, configured by `apps/web/wrangler.jsonc` (not Cloudflare Pages). Cloudflare build settings: root `apps/web`, build `npm run build`, deploy `npx wrangler deploy`, `NODE_VERSION=22`. Test address: fccpa.little-tree-5bd8.workers.dev.
- Cloudflare runs `npm ci`, so `package-lock.json` must stay in sync with `package.json`. After changing dependencies, verify `npm ci && npm run build` in a fresh clone before pushing.
- Redirects are in `apps/web/public/_redirects`; the sitemap is `apps/web/public/sitemap.xml`. Images are local in `apps/web/public/images`; do not link to Hostinger image URLs.

## Forms

- Forms are switched off: `FORMS_ENABLED = false` in `apps/web/src/lib/siteConfig.js` shows email and booking buttons (`FormFallback`) instead.
- To turn them on: verify Resend for `send.forestcity.pro`, then convert `apps/web/functions/api/submit.js` (written as a Pages Function, not used by the Worker) into the Worker setup, set `RESEND_API_KEY` and `MAIL_FROM`, and flip the flag.

## Horizons changes

Horizons (Hostinger AI Builder) has no GitHub sync. Matt exports code manually (a weekly Monday reminder is scheduled). Before cutover, merge any Horizons changes made after the November 4, 2026 export into `apps/web`, keeping this repo's fixes: no PocketBase or admin pages, local images, form fallback, Worker config.

## DNS (for reference)

forestcity.pro DNS is moving to Cloudflare. Keep the Google Workspace email records (MX smtp.google.com, SPF, google._domainkey DKIM, _dmarc) unchanged, and keep `records` (Vercel) and `portal` (Fly.io) as DNS only.
