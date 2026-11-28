# Migration status (as of November 28, 2026)

Goal: move forestcity.pro (and the forestcitycpa.com redirect) off Hostinger Horizons to free Cloudflare Pages hosting.

## Done
- Site converted from the Horizons export; builds and all pages render (`apps/web`).
- Forms email hello@forestcity.pro via `apps/web/functions/api/submit.js` (Resend). Referral form fixed; scorecard requests now notify Forest City.
- Broken Fantastical iframe and dead Privacy/Terms links fixed.
- The 4 Hostinger-hosted images (incl. headshot) now live in `apps/web/public/images`; no Hostinger image URLs remain.
- forestcity.pro: registered to 2028-06-28, auto-renew on; nameservers apollo/athena.dns-parking.com (Hostinger); DNS records reviewed (only `@` ALIAS and `www` CNAME point at Horizons; keep Google MX/SPF/DKIM/DMARC, Google and Box verification, `records` (Vercel) and `portal` (Fly.io) as DNS-only).
- Sitemap submitted to Bing (live Horizons sitemap); new sitemap drops /admin/login and /landing-point-welcome.

- Launch simplified (November 28): forms switched off; email and booking buttons shown instead. Resend moved to after launch.

- Cutover done for forestcity.pro (November 28): DNS on Cloudflare, domain and www attached to the fccpa Worker, email tested OK. forestcitycpa.com added to Cloudflare with a 301 redirect rule to https://forestcity.pro/cpa; nameserver change pending activation.

## Remaining

1. Done Nov 28: forestcitycpa.com and www redirect to forestcity.pro/cpa with a valid certificate.
2. Turn on Crawler Hints (Caching > Configuration) for forestcity.pro.
3. Cancel Horizons about a week after cutover; then delete the weekly Horizons export reminder.
4. Later: Resend and forms (see CLAUDE.md).

## Earlier plan (superseded) (owner: Matt unless noted)
1. Resend: sign up, add domain `send.forestcity.pro`, send Claude the DNS records it shows; then add them in Hostinger DNS.
2. Cloudflare: create account, create Pages project from this repo (settings in README), add RESEND_API_KEY and MAIL_FROM, test the .pages.dev preview and all four forms.
3. Before cutover: forestcitycpa.com records and Redirects tab; DNSSEC status for both domains (off required).
4. Before cutover: get the latest Horizons code export from Matt (Horizons/AI Builder has no GitHub sync; a weekly Monday reminder to export manually is scheduled) and merge any Horizons changes made since the November 4 export into `apps/web`.
5. Cutover: add both domains to Cloudflare, check imported records (set `records` and `portal` to DNS only), switch nameservers at Hostinger, attach forestcity.pro and www to Pages, add forestcitycpa.com -> forestcity.pro/cpa 301 redirect, turn on Crawler Hints.
6. Cancel Horizons one week after cutover.

## Optional (Claude, no input needed)
- Prerender pages so search engines get full HTML without running JavaScript.
