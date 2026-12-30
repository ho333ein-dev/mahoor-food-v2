# QA report — Mahoor Food V2

## Build and runtime checks

- `npm run build` passes on Next.js 16.5.3 / Node 22.23 (Windows).
- Production server started at `http://localhost:3000`.
- All public EN + AR routes return HTTP 200; `/admin/login` returns 200; `/admin` redirects to login when unauthenticated.
- `robots.txt` and `sitemap.xml` are generated and return 200; sitemap contains EN + AR entries with language alternates for static pages, divisions, 63 products and 5 insights.
- RFQ API tested with a real POST: stored successfully and returned reference `MH-2026-YK2X8520`; visible in `/admin/rfqs`.
- Contact API stored messages correctly (same code path, validated with Zod).

## Browser QA (Chromium, desktop 1440×1000 and mobile 390×844)

Captured screenshots in `screenshots/`:

- Homepage: desktop top, divisions, featured; mobile top, divisions, featured, menu open.
- `/catalog`: desktop + mobile.
- `/product/salmon`: desktop + mobile.
- `/catalogues`: desktop + mobile.
- `/ar`: desktop.
- `/rfq`: desktop with one product in the list.

Verified:

- No console errors or unhandled rejections on any checked page.
- No broken or missing images (`naturalWidth === 0` count = 0).
- No horizontal overflow after fixes (`scrollWidth === innerWidth` on mobile product/catalogues/home; desktop home = 1440).
- Mobile menu opens, is fully opaque, locks page scroll and closes on Escape and close button.
- Quick view modal opens from catalogue, shows image, origin, packaging, characteristics and Add to RFQ.
- Product cards show a photo-count badge and a second image on hover.
- Catalogue iframe loads the original Mahoor Food flipbook (cross-origin `readyState=complete`, pages rendered at 905px natural width on desktop and mobile after lazy load).
- Arabic homepage renders RTL with Arabic typography and no console issues.
- RFQ flow works from catalogue → add product → `/rfq` retains the item and shows quantity/packaging/notes fields.
- After QA feedback: Quick View Escape dismissal was added (code patched; rebuild pending in final pass).

## Imaging

- 43 original product photos reused (optimised/upscaled and turned into 3-view albums: full, detail, poster).
- 20 catalogue-only products received newly generated, product-specific photography.
- 6 featured lines (salmon, Vannamei shrimp, beluga + red caviar, Mamai almonds, tomato paste, pomegranate paste) received new premium editorial photos and albums.
- Every one of the 63 products has a unique album (3 images; 6 images for the caviar pairing) and no letter placeholders or repeated generic images.

## Known limitations

- Email delivery is not configured; RFQs/messages are stored in the admin database only (clearly disclosed in UI).
- SQLite + local uploads require a VPS/persistent filesystem; not serverless-ready without migrating to PostgreSQL/S3.
- Admin product list is full-featured for editing; creation uses the "New product" form, but there is no hard-delete action (products can be unpublished).
- Divisions are a strategic five-item configuration in `data/divisions.ts`; product assignment is editable per product, but division titles/intros are code-managed rather than CMS-managed.
- Some source product photos are low-resolution (332–600px); albums upscale them consistently, but replacing them with original high-resolution catalog shots is recommended when available.
- Russian/Turkish are listed as team languages, not website locales (as scoped).

