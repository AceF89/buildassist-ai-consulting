# BuildAssist AI — consulting website

A light, editorial consulting website. Static HTML, CSS and JavaScript, with self-hosted open-source fonts and original generated artwork. No framework, package installation, database or client-side tracking is required.

## Preview

```bash
cd /Users/acefaheem/Documents/NewAppProjects/BuildAssist-AI/consulting-site
python3 -m http.server 18111 --bind 127.0.0.1
```

Open http://127.0.0.1:18111/.

## Hosting and temporary domain facade

GitHub Pages publishes `main` from `/`. The public origin is https://acef89.github.io/buildassist-ai-consulting/.

`ops/worker.mjs` provides a narrow Cloudflare facade for `buildassistai.com` and `www.buildassistai.com`. It serves only the consulting homepage, its two specifically named policy pages, robots/sitemap and a fixed asset allowlist from GitHub Pages. Existing app/auth/payment/legal/admin routes continue to the existing Render origin with their original URLs and headers. Cookies, authorization and query strings are never sent to GitHub. If GitHub is unavailable, the original site is the fallback. No app backend, payment settings, screening settings or email records are changed.

Rollback: remove only the consulting Worker routes and restore the two website records to DNS-only, as recorded in `ops/dns-rollback.json`. The Render service remains intact. Do not change API, mail, MX, DKIM or SPF records.

## Inquiry form

The form prepares a `mailto:` draft, shows a copyable brief fallback, and never submits a message automatically. Nothing is persisted to local storage or a database. The visitor reviews and sends the message in their own mail app. The target is info@buildassistai.com.

## Design and content

The application scenarios are explicitly illustrative, not client case studies. No customers, testimonials, certifications or results have been invented. The site policies are separate from the application's existing terms/privacy routes.

Fonts: Manrope and Instrument Serif, licensed under SIL OFL (copies in assets). Artwork was generated for this site. Respect `prefers-reduced-motion`; tab controls support arrow keys, Home and End; navigation and native FAQ controls work with a keyboard.
