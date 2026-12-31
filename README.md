# Mahoor Food — V2 Premium B2B Export Platform

A complete redesign and rebuild of mahoorfood.com as an international B2B food-export website, independent of WordPress or any proprietary website builder.

- **Live site (GitHub Pages, static front-end):** https://ho333ein-dev.github.io/mahoor-food-v2/
- **Full-stack version (local / VPS):** `http://localhost:3000`
- **Stack:** Next.js 16 (App Router), TypeScript, custom editorial CSS, SQLite via `better-sqlite3`, JWT session auth, self-hosted fonts.
- **Languages:** English at `/`, Arabic at `/ar` (RTL, Amiri / IBM Plex Sans Arabic).
- **Catalogue:** 63 products across 5 divisions, each with a photo album (3–6 images), dedicated page, related products and RFQ action.

## What is included

| Area | Route |
|---|---|
| Homepage | `/` and `/ar` |
| Complete catalogue (search, filters, quick view, RFQ) | `/catalog` |
| Five divisions | `/catalog/fisheries-caviar`, `/catalog/dried-fruits-nuts`, `/catalog/saffron-speciality`, `/catalog/canned-processed-foods`, `/catalog/juices-nectars` |
| 63 product detail pages | `/product/[slug]` |
| About | `/about` |
| Export services | `/services` |
| Private label / OEM | `/private-label` |
| Quality & documentation | `/quality` |
| Catalogue library with both original flipbooks embedded | `/catalogues` |
| Insights (5 bilingual articles) | `/insights`, `/insights/[slug]` |
| Contact | `/contact` |
| Request for quotation (multi-product list + buyer form) | `/rfq` |
| Privacy / Terms | `/privacy`, `/terms` |
| Admin CMS (full-stack version only) | `/admin` |

All routes above have an Arabic counterpart under `/ar/...`.

## Key B2B features

- 63-product searchable catalogue with division/family filters, sorting and a **Quick View** modal.
- **RFQ list** allowing buyers to add multiple products, set quantities, packaging preferences and notes, then submit company, contact, destination country, port, Incoterm and message. In the full-stack version requests are validated with Zod and stored in SQLite (`rfqs` + `rfq_items`). On GitHub Pages the RFQ/Contact forms open a pre-filled email to info@mahoorfood.com (clearly disclosed in the UI).
- Product pages with **photo albums**, gallery lightbox, spec-sheet print view, related products and one-click Add to RFQ.
- **Catalogue library** embedding the two original official Mahoor Food flipbooks inside a premium reading frame with volume tabs, contents list, fullscreen and open-in-new-tab actions.
- Bilingual field-level content for products, pages, insights and site chrome.
- SEO: unique titles/descriptions, canonical URLs, `hreflang` (en/ar), Open Graph, Twitter cards, Organization + Product + Breadcrumb JSON-LD, `sitemap.xml`, `robots.txt`.
- Self-hosted admin CMS: product management (copy, album, SEO fields, publish), page editing, insight editing, RFQ and message management, image uploads.

## Architecture

```
app/
  (site)/          English public routes
  (site-ar)/ar/    Arabic public routes
  admin/           Self-hosted CMS + auth (full-stack only)
  api/rfq/         RFQ submission endpoint
  api/contact/     Contact endpoint
  sitemap.ts       EN + AR sitemap
  robots.ts
components/
  site/            Header, Footer, HomePage, ProductCard, CatalogueClient, ProductGallery,
                   CatalogueViewer, RfqClient, ContactForm, AddToRfq, RfqProvider, Reveal
  pages/           Shared page compositions
  admin/           AdminShell
data/
  seed.json        63 products + 5 insights (generated from verified prototype data + editorial copy)
  pages.json       Bilingual long-form page content
  divisions.ts     Five division definitions
  mahoor.db        SQLite database (created on first run; gitignored)
lib/
  public-data.ts   File-based public data layer (auto-generated; used by public pages)
  db.ts / data.ts  SQLite schema, auto-seed, admin queries
  auth.ts          JWT cookie session + bcrypt password check
  i18n.ts          English/Arabic UI dictionary
  seo.ts           Metadata + JSON-LD helpers
public/
  assets/images/products/        Original product photos + generated catalogue-only photos
  assets/images/products/album/  3-image album derivatives per product
  assets/images/atmosphere/      Editorial and division imagery
  uploads/                       CMS-uploaded images (runtime)
scripts/
  build-seed.mjs        Rebuild data/seed.json
  build-albums.mjs      Generate album derivatives
  build-public-data.mjs Generate lib/public-data.ts
  static-build.mjs      Static export build for GitHub Pages
  postprocess-static.mjs Prefix assets for the GitHub Pages subpath
  serve-static.mjs      Local preview server for the exported site
```

## Local setup (full-stack)

Requirements: Node.js 22+, npm.

```bash
npm install
cp .env.example .env    # set ADMIN_EMAIL, ADMIN_PASSWORD, AUTH_SECRET, NEXT_PUBLIC_SITE_URL
npm run dev             # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

The SQLite database is created and seeded automatically at `data/mahoor.db` on first request. Delete that file to re-seed from `data/seed.json` and `data/pages.json`.

### Admin

- URL: `/admin/login`
- Default credentials (if no `.env`): `admin@mahoorfood.com` / `ChangeMe-Mahoor-2026!`
- **Change these before production** via `.env` (`ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET`).
- Edit products (EN/AR copy, album, image uploads, SEO, publish), pages, insights, RFQs and contact messages.

### Important limitation

RFQs and contact messages are stored in the database and visible in `/admin`, but this build does **not** send email notifications (no SMTP configured). The UI says the request is stored, not sent. Wire an SMTP/transactional provider in `app/api/rfq/route.ts` and `app/api/contact/route.ts` to enable email.

## GitHub Pages static build

GitHub Pages hosts static files only, so the admin CMS, SQLite database and API routes are not available there. The repository includes a static export pipeline producing `out/` with the complete public website (all pages, 63 products, albums, Arabic, filters, quick view, RFQ list, catalogue viewer):

```bash
node scripts/build-public-data.mjs   # regenerate file-based public content
node scripts/static-build.mjs        # build out/ with basePath /mahoor-food-v2
node scripts/postprocess-static.mjs  # prefix local assets for the GitHub Pages subpath
node scripts/serve-static.mjs        # optional local preview on http://localhost:4173/mahoor-food-v2/
```

The `gh-pages` branch contains the generated static site. The full Next.js source with CMS and API remains the production target for a VPS per `DEPLOYMENT.md`.

## Content integrity

- Product facts are limited to the original website, the two official catalogues and the supplied prototype data.
- No MOQ, weights, prices, grades, certification names, production capacity or export destinations are invented.
- Items awaiting client confirmation are kept privately in `CLIENT_CONFIRMATION.md`, never displayed publicly.
- Generated product photographs represent the food itself and do not invent company packaging, labels, factories or certificates.
