# Landingcraft

An Astro site, built with [sitereal](https://sitereal.app).

```bash
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

Everything here is ordinary Astro: pages in `src/pages`, components in
`src/components`, assets in `public`. Edit them by hand or in the builder —
they are the same files. An edit to a page's, a component's or a layout's
markup shows up in the builder as you save it; anything else you edit by hand
is never written over: the builder notices, leaves it alone, and asks which
version to keep.

`site.sitereal` holds what the builder needs to show this site visually
(page trees, design system, settings). The site itself never reads it: delete
it and `npm run build` still produces the same output — you would just lose
visual editing. Keep it in version control.

## Deployment (Cloudflare Pages)

- Build command: `npm run build` · Output directory: `dist`
- `postbuild` generates `dist/sitemap.xml` and adds responsive image attributes.
- `functions/api/inquiry.js` handles the inquiry forms (`POST /api/inquiry`).
  Set these environment variables in Cloudflare Pages (Settings → Environment variables):
  - `RESEND_API_KEY` — Resend API key for email delivery
  - `INQUIRY_TO` — destination inbox (default `info@sdposeidon.com`)
  - `INQUIRY_FROM` — verified sender, e.g. `Poseidon Website <website@poseidonlandingcraft.com>`
  - `INQUIRY_WEBHOOK` — optional JSON webhook fallback
- `public/_redirects` maps the old WordPress archive URLs (301).
- `public/_headers` sets security and cache headers.

## Analytics

Set `PUBLIC_GA_ID` (e.g. `G-XXXXXXXXXX`) at build time to enable GA4. Form
submissions fire a `generate_lead` event. When the variable is empty, no
analytics script is rendered.

## Images

`public/uploads/responsive/` holds 800px-wide WebP variants used by `srcset`.
Re-run `node scripts/optimize-images.mjs` after adding new uploads.
