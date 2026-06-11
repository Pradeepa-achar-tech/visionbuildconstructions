# Vision Build Constructions — Website

A modern, animated, SEO + local-SEO optimised marketing site for a coastal-Karnataka
construction company. Built with **Astro + React + Tailwind**, deploys **free** on Render.

Service areas: **Udupi · Mangalore · Kundapura · Honnavar · Gokarna · Shiroor · Byndoor.**

---

## 🚀 Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

Requires Node 18.20+ / 20.3+ / 22+ (you have 24 ✅).

---

## ✏️ Where to edit content (start here)

**`src/data/site.ts`** is the single source of truth. Change it and it updates the
header, footer, contact buttons, SEO schema, sitemap and all location pages:

- **Phone / WhatsApp / email** — `phoneDisplay`, `phoneE164`, `whatsappNumber`, `email`
- **Address & map** — `address`, `geo` (office lat/lng)
- **Stats, services, advantages, projects, testimonials, FAQ** — all in this file
- **Service areas** — the `towns` array (each town auto-generates `/locations/<slug>`)

Everything marked `PLACEHOLDER` must be replaced with your real details.

### Other things to replace
| Item | File |
|------|------|
| Logo / favicon | `public/logo.svg`, `public/favicon.svg` |
| Social share image | `public/og-default.svg` → export a **1200×630 PNG** as `og-default.png`, then update the default in `src/components/BaseHead.astro` |
| Project photos | currently placeholder tiles in `src/pages/projects.astro` and the home page — swap in real images under `public/` |
| Live domain | `astro.config.mjs` (`SITE_URL`), `public/robots.txt` |

---

## 🌐 Deploy free on Render

1. Push this folder to a GitHub/GitLab repo.
2. On Render: **New + → Static Site** (or **Blueprint** to use `render.yaml`).
3. Settings:
   - **Build command:** `npm install && npm run build`
   - **Publish directory:** `dist`
4. Deploy. Static Sites are free, CDN-served and never spin down.
5. Add your custom domain in Render → **Settings → Custom Domains**, then update
   `SITE_URL` in `astro.config.mjs` and the `Sitemap:` line in `public/robots.txt`.

---

## 📈 SEO & Local SEO — what's already built in

- Per-page `<title>`, meta description, canonical, Open Graph + Twitter cards
- **JSON-LD `GeneralContractor` schema** with address, geo, opening hours and
  `areaServed` for all 7 towns (`src/components/BaseHead.astro`)
- **Per-town landing pages** (`/locations/udupi`, etc.) targeting
  "construction company in <town>" with local `Service`, `FAQPage` & `BreadcrumbList` schema
- Auto `sitemap-index.xml` + `robots.txt`
- Geo meta tags, semantic headings, fast static HTML, mobile-first, reduced-motion support

### Do this after launch (off-site, the highest-impact local SEO)
1. Create a **Google Business Profile** for each town/office you operate in — this is
   what drives the Google Maps "local pack". Use the **same** name, address & phone (NAP)
   as in `site.ts`.
2. Put your Google Business share link in `site.social.googleBusiness` (feeds schema).
3. Submit `sitemap-index.xml` in **Google Search Console**.
4. Get listed in JustDial / Sulekha / local directories with identical NAP.
5. Collect Google reviews — they strongly influence local ranking.

---

## 🎬 Animations
- Scroll-reveal via IntersectionObserver (`.reveal` class, see `src/layouts/Layout.astro`)
- Animated stat counters (React island, `src/components/react/StatCounter.tsx`)
- Floating hero card, town marquee, hover micro-interactions (Tailwind keyframes)
- All respect `prefers-reduced-motion`.

## 🗂 Blog + admin (planned, not built)
A blog with an image-upload admin panel needs a backend or CMS, which a free static
host can't run alone. When ready, the cleanest free options are Astro Content Collections
(git-based) or a free headless CMS — ask and it can be added.
