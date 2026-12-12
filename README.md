# مؤسسة نبتة وطن — Nabtat Watan Est.

Informational Arabic (RTL) corporate website. React + TypeScript + Vite + Tailwind CSS v4 + Lucide.
**Not an e-commerce site:** no cart, prices, ordering, accounts or reviews. WhatsApp and phone links are for inquiries only.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve the production build
```

## Structure

```
src/
  data/siteContent.ts      ← ALL copy, contact details, categories and image references
  index.css                ← design tokens (@theme) and base styles
  components/
    brand/Logo.tsx         ← renders the approved logo file once configured
    layout/                Header, MobileNavigation, Footer
    sections/              Hero, About, Categories, Gallery, Contact
    ui/                    Photo, ButtonLink, SectionHeading, CategoryCard, GalleryItem, ContactItem
  hooks/useActiveSection.ts ← nav active state
public/images/             ← WebP images, each in 288w and 576w
```

## Design system

Colors come from the Higgsfield identity guide: deep green `#0A3C2A`, gold `#D9AE36`, leaf green `#3B7E63`,
ink `#231F20`, ivory `#F9F7EF`, gold wash `#C9C9A6`. `ivory-deep` (`#F0EDDD`) is the only derived tone.
Gold is decorative or used on dark surfaces only (low contrast on ivory). Fonts: Tajawal (Arabic), Inter (English), self-hosted via Fontsource.

## Replacing interim assets

1. **Logo:** put the approved files in `public/brand/` and set `brand.logo.onLight` / `onDark` in `siteContent.ts`.
   Until then a plain typographic wordmark is shown. It is not the logo.
2. **Photos:** each image is `public/images/<name>-288.webp` and `<name>-576.webp`. Replace both files
   (and update `width`/`height` + `alt` in `siteContent.ts` if the ratio changes). Add 1152w and a `srcSet` entry in
   `components/ui/Photo.tsx` when higher-resolution originals are available.
3. **Bakery card:** set `photo` on the `bakery` entry in `categories` (currently an icon tile).

## Current image status (interim)

All photographs are crops of frames from the supplied promotional video (576×1024, so images top out at 576px wide).
The TikTok watermark was cropped out, not retouched. They are real footage of the business, but should be replaced
with original, full-resolution photos before launch.

## Pending client confirmation

- Approved original logo file (SVG / transparent PNG, light and dark versions).
- Original unwatermarked photos/video, plus real bakery and fruit photos.
- Exact street address (the ad says شارع البلد الأمين) and whether to show a map.
- Working hours, delivery availability and terms (not claimed anywhere on the site).
- Official social media account URLs (none are linked).
- Whether visible third-party product brands in shelf photos are acceptable.
- Domain / hosting and an Open Graph share image.
