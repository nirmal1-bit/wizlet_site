# Wizlet website

Marketing site and legal pages for the Wizlet app: Next.js 16 (App Router),
Tailwind CSS 4, every page prerendered as static HTML.

| Page | Path |
|---|---|
| Home (landing, FAQ) | `/` |
| Privacy Policy | `/privacy-policy` |
| Terms & Conditions | `/terms-and-conditions` |
| Delete your account (required by Google Play) | `/delete-account` |
| Support | `/support` |

The app links to `/privacy-policy` and `/terms-and-conditions` under
`AppConfig.websiteUrl` (`wizlet/lib/core/config/app_config.dart`): once this
site is live, set `websiteUrl` there to its address.

## Before going live

1. **Fill in the placeholders** in `lib/site.ts`: `operator` (your name or
   company), `contactEmail`, `governingLaw`. Until then they show in the
   legal pages in [brackets]. Also replace “[your hosting provider]” in
   `app/privacy-policy/page.tsx`.
2. **Have the legal pages reviewed.** They describe what the app and backend
   actually collect (checked against the code), but they're a starting point,
   not legal advice. Update them whenever data handling changes, and bump
   `legalUpdated` in `lib/site.ts`.
3. **Set `NEXT_PUBLIC_SITE_URL`** to the real domain for the production build
   (see `.env.example`).

## SEO

- Metadata per page (title template, description, canonical URL), Open Graph
  and Twitter cards with a generated share image (`app/opengraph-image.tsx`).
- `sitemap.xml`, `robots.txt` and a web manifest, generated from `lib/site.ts`.
- Structured data: `MobileApplication` and `FAQPage` JSON-LD on the home page.
- Semantic HTML, one `h1` per page, skip link, `lang` on non-English words.
- After launch: add the site to Google Search Console and submit the sitemap.

## Develop

```sh
npm install
npm run dev        # http://localhost:3000
npm run lint
NEXT_PUBLIC_SITE_URL=https://your-domain.com npm run build && npm start
```

## Brand

Colours, type and the logo follow the app (“Highlighter” palette, Inter, the
fact-card mark from `wizlet/tool/brand/`). The widget pictures on the home page
are drawn in HTML (`components/widget-mockups.tsx`), not screenshots.
