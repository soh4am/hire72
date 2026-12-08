# Hire72 — Official Website

**Building Global Teams Through India. Curated Shortlists in 72 Hours.**

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS · Framer Motion · Lucide icons.

## Run it

```bash
npm install
npm run dev        # http://localhost:3072
npm run build && npm start   # production
```

Node 20.9 or newer is required (Node 22 recommended).

## Hosting

- **Vercel (easiest):** import the folder or Git repo, framework is detected as Next.js, add the env vars below, deploy.
- **Any Node server:** `npm ci && npm run build && npm start` (listens on port 3072; put it behind a reverse proxy).
- `/preview/laptop` and `/preview/phone` are internal review pages (noindex, blocked in robots.txt). They can stay or be deleted (`app/preview`, `components/preview`).

## Go-live checklist

| What | Where | Status |
|---|---|---|
| Enquiry delivery (contact form + demo requests) | `ENQUIRY_WEBHOOK_URL` env var → Zapier / Make / HubSpot / Slack / n8n | **Required.** Without it, submissions only go to the server log. |
| Live calendar booking | `NEXT_PUBLIC_CALENDLY_URL` env var | Optional. When set, `/book-a-demo` embeds Calendly. Otherwise visitors request a preferred slot and your team confirms by email. |
| Public site URL (SEO, sitemap, canonical) | `NEXT_PUBLIC_SITE_URL` | Required for production. |
| Email, phone, office address, social links | `lib/site.ts` | Placeholders. Shown as "To be confirmed" until filled. |
| Insights article copy | `lib/insights.ts` | Marketing drafts, review before launch. |
| Open Graph share image | add `app/opengraph-image.png` (1200×630) | Not yet created. |

Copy `.env.example` to `.env.local` and fill in values.

## Content: verified vs. marketing

All business content lives in `lib/content.ts`, tagged by source:

- **[VERIFIED]: from the Hire72 Startup Hiring Deck:** 28 mandates, 320 hires, four case studies (market, roles, days, hires), the seven-step infrastructure, the four-stage 72-hour model and disclaimer, US/UK/Middle East focus areas, five talent hubs, the 16 roles across two capability groups, "What we support" models, post-placement support items.
- **[MARKETING]: suggested website copy:** section supporting text not in the deck, per-step detail text in the AI section, the "conventional agency vs Hire72" comparison, Insights articles (perspective only: no statistics, research or citations).
- **Shown as illustrative:** salary comparison from deck slide 2 (Capabilities page), labelled illustrative.
- **Deliberately not published:** pricing / commercial terms (deck slide 10), any client names, logos, testimonials, team bios, certifications, offices or partnerships.

## Structure

```
app/
  page.tsx                 Homepage: splash, hero, stats, capabilities, reach, hiring models, impact, insights, CTA
  about/  approach/  capabilities/  case-studies/  contact/
                           One page per top-ribbon tab (nav lives in lib/site.ts)
  book-a-demo/             Booking experience
  preview/[device]/        Internal laptop/phone preview (not indexed)
  insights/                Listing + [slug] article pages
  api/enquiry/route.ts     Validates and forwards submissions
  sitemap.ts, robots.ts, icon.svg, not-found.tsx
components/
  sections/                Hero, About, AiAdvantage, Capabilities, GlobalReach,
                           Approach, CaseStudies, Models, FinalCta, Contact
  home/                    Homepage sections (stats, tabs, tiles, impact, insights)
  viz/                     Charts and diagrams
  fx/                      Animation helpers (intro splash, scroll reveals, tilt)
  booking/BookingFlow.tsx  Date → time → details → confirmation
  EnquiryForm.tsx          Shared validated form
  WorldMap.tsx             Dotted map + animated arcs
lib/
  content.ts  insights.ts  site.ts  validation.ts  geo.ts  map-pins.json
public/maps/               Pre-generated dotted maps (npm run maps)
```

To add an article, append to `lib/insights.ts`. The listing, homepage cards, routes and sitemap update automatically.

## Accessibility & performance

- Keyboard: skip link, visible focus rings, arrow-key navigation in the 7-step tablist, Escape closes the mobile menu.
- `prefers-reduced-motion` respected (Framer `MotionConfig` + CSS).
- Above-the-fold hero animates with CSS so it shows before JavaScript loads.
- Maps are static SVGs (~10 KB gzipped); all pages except the API are statically pre-rendered.
