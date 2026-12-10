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

## Live verification — December 10, 2026

Live: **https://buildassistai.com/** and **https://www.buildassistai.com/**. GitHub Pages origin is built and serves the same site over HTTPS. Cloudflare Worker version `72fc53b7-adb9-4753-82b2-8e74169ffac6` supplies only the marketing facade.

Desktop, 390px/320px phone and corrected 768px tablet layouts were visually inspected. Navigation, stage tabs (including arrow-key selection), FAQ expansion, required form fields and the generated inquiry fallback passed. No browser console errors were observed. Browser automation blocks `mailto:` handoff, so a real email-send test is not claimed or attempted; no message was sent. Fonts and original artwork are local; no analytics or third-party client scripts are loaded.

API health UP; screening false; webmail 200. API/mail A records remain `82.180.163.67`; MX remains `10 mail.buildassistai.com`. Existing `/privacy`, `/terms`, `/admin/login` and synthetic payment-path requests retain the original Render response: “The web application is not publicly available yet.” They were intentionally not enabled or replaced by consulting policies. No app backend/payment/screening configuration was modified.

The only DNS mutations were enabling the proxy on the **existing** apex and www CNAME records; both still point to `buildassist-staging-web.onrender.com`. The account's existing Full/Automatic TLS mode was left unchanged. Cloudflare is the reversible facade, while the static website is hosted on GitHub Pages. No paid plan or subscription was added.

- [Verification](ops/verification.json)
- [Public readback](ops/public-readback.json)
- [Offline routing checks](ops/verify-routing.mjs)
- [Rollback record](ops/dns-rollback.json)

Full DNS zone export retained privately in the owner's Downloads and local temporary backup; it is not published in this repository.
