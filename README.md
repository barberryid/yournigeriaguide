# Your Nigeria Guide

Astro static website for [yournigeriaguide.com](https://www.yournigeriaguide.com), a single-purpose marketing site for Benjamin, a private travel guide based in Lagos. The site explains the service, shows photo and video proof, and pushes visitors to contact Benjamin directly on WhatsApp.

## Tech Stack

- Astro static site generation (`output: 'static'`)
- Tailwind CSS via `@astrojs/tailwind`
- A build hook for sitemap generation and SEO checks
- TypeScript
- GitHub version control
- Cloudflare Pages hosting

## Local Development

Install dependencies:

```bash
npm install
```

Start the local dev server (Astro prints a URL, usually `http://localhost:4321`):

```bash
npm run dev
```

Run a production build and preview it locally:

```bash
npm run build
npm run preview
```

Run `npm run build` before committing stable work.

## Project Structure

The site is a small set of fixed pages rather than a content collection.

```
src/
  pages/        Routed pages (index, contact, things-to-do,
                lagos-private-guide, nigeria-visa-invitation-letter)
  components/   Section + UI components (Hero, Services, Pricing, Reviews,
                Gallery, Faq, Contact, and the WhatsApp CTAs)
  layouts/      BaseLayout.astro (shared shell, SEO/OG head)
  data/         site.ts — central content + config
  styles/       global.css
public/
  images/       Optimised site images, grouped by section
                (hero, about, services, gallery, reviews, og, …)
  videos/       Optimised tour videos
  favicon.svg, robots.txt, _headers
archive/        Raw source originals + retired assets (not used by the build)
```

## Editing Content

Most editable copy and config lives in **`src/data/site.ts`**:

- `SITE` — guide name, display phone number, WhatsApp URL, daily price, domain, and all SEO/Open Graph metadata.
- `FAQ` — the question/answer list rendered by `Faq.astro`.

Update those values in one place and they propagate across the site. Page-specific copy lives in the relevant component under `src/components/` or page under `src/pages/`. A new page is added by creating an `.astro` file in `src/pages/`; it is served at `/file-name/`.

When changing the WhatsApp number or daily rate, update `site.ts` only — the components read from it.

## Images and Video

Optimised, web-ready media lives in `public/images/<section>/` and `public/videos/`, and is served from `/images/...` and `/videos/...`.

Raw originals (WhatsApp exports, full-size portraits, unedited clips) are **kept locally and out of git** — see the `.gitignore` rules for `new videos*/` and `*new images/`. Retired or unsorted source files live in `archive/`. Only add optimised copies to `public/`.

## Search and image checks

Running `npm run build` generates responsive WebP files in `dist/photos/` and a page and image sitemap at `dist/sitemap.xml`. The original public image URLs remain available. Use `Photo.astro` for local content photos and pass the layout the same breadcrumb label and FAQ array shown on the page.

`scripts/seo.mjs` reads the built HTML, checks metadata, internal pages and anchors, image variants and JSON-LD, and excludes the error page from the sitemap. The Cloudflare preview has a host-specific noindex rule in `public/_headers`.

## Styling

Tailwind is configured in `tailwind.config.mjs` with a project theme:

- **Colours** under the `nigeria` palette: `deep` `#0B5D3B`, `fresh` `#128C4A`, `whatsapp` `#25D366`, `sand` `#F4E7D0`, `cream` `#FAF7F0`, `clay` `#C46A3A`, `charcoal` `#1C1C1C`.
- **Fonts**: `display` = Playfair Display, `sans` = Inter.
- Custom `adire-pattern` background, plus `whatsapp` / `card` / `card-hover` shadows.

Use these theme tokens rather than hardcoded hex values so the look stays consistent.

## Deployment

Cloudflare Pages deploys automatically from the connected GitHub repository.

- Framework preset: `Astro`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`
- Node.js version: `22` or later
- Production branch: `master`

The configured production site is `https://www.yournigeriaguide.com`. Do not commit local `.env` files.

## Git Workflow

Iterate locally, build to check, then push grouped, stable changes:

```bash
git status
git add .
git commit -m "Update Your Nigeria Guide"
git push
```

Cloudflare Pages builds and deploys the pushed commit from `master`.

## Links

- **Production:** https://www.yournigeriaguide.com
- **GitHub:** https://github.com/barberryid/yournigeriaguide
- **Cloudflare preview:** https://yournigeriaguide.pages.dev/
