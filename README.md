# Exora Orchards — website

Next.js 15 (App Router, TypeScript), fully static except the `/api/lead` endpoint.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` and set:

- `NEXT_PUBLIC_SITE_URL`: the live domain (canonical URLs, sitemap, OG tags)
- `LEAD_WEBHOOK_URL`: optional; enquiry form submissions are POSTed here as JSON (CRM, Apps Script, n8n). Without it, leads are only logged on the server.

## Where to edit

| What | File |
| --- | --- |
| Brand facts, claims, contact, team, agronomist | `src/content/site.ts` |
| Scenarios, cost model, distances, risks, timeline | `src/content/data.ts` |
| FAQs (also emitted as FAQPage schema) | `src/content/faqs.ts` |
| Colours, type scale, components | `src/app/globals.css` |

## Media

Source drone clip: `assets/source/drone.mp4`. Run `npm run media` to regenerate the compressed hero videos (`public/media`) and still frames (`public/images`).

## SEO built in

Per-page titles, descriptions and canonicals · Open Graph and Twitter cards with a generated OG image · `sitemap.xml` (with image and video entries) · `robots.txt` · web manifest · JSON-LD for Organization, WebSite, Place, VideoObject, BreadcrumbList and FAQPage · semantic headings and landmarks · static pre-rendering · AVIF/WebP images · a poster-first hero video that is skipped for data-saver and reduced-motion users.
