# CLAUDE.md — Your Nigeria Guide

## Project Reference

- **Site:** yournigeriaguide.com (production `https://www.yournigeriaguide.com`)
- **Type:** Astro static marketing site for Benjamin, a private travel guide in Lagos. It is **WhatsApp-first** — every section drives the visitor to contact Benjamin on WhatsApp.
- **Stack:** Astro (static output), Tailwind CSS (`@astrojs/tailwind`), `@astrojs/sitemap`, TypeScript, GitHub, Cloudflare Pages.
- **GitHub:** https://github.com/barberryid/yournigeriaguide
- **Cloudflare preview:** https://yournigeriaguide.pages.dev/

### Paths

- Project folder: `C:\Users\Gary\code\yournigeriaguide`
- Optimised site media: `public/images/<section>/` and `public/videos/`
- Raw source originals: kept locally and **out of git** (`.gitignore` covers `new videos*/` and `*new images/`); retired or unsorted originals live in `archive/`

### Build (Git Bash)

```bash
cd "/c/Users/Gary/code/yournigeriaguide"
npm run build
```

PowerShell: `cd "C:\Users\Gary\code\yournigeriaguide"`

### Publish changes

```bash
git status
git add .
git commit -m "Update Your Nigeria Guide"
git push
```

Cloudflare Pages auto-deploys the pushed commit from `main`.

## Conventions

- **Content and config live in `src/data/site.ts`.** `SITE` holds the guide name, display phone, WhatsApp URL, daily price, domain, and SEO/Open Graph metadata; `FAQ` holds the question/answer list. Change these values here, not in individual components.
- **Pages are fixed `.astro` files** in `src/pages/` (there is no content collection). A new page is a new file, served at `/file-name/`.
- **Styling uses the Tailwind theme** in `tailwind.config.mjs`. Use the `nigeria` palette tokens (`deep` `#0B5D3B`, `fresh` `#128C4A`, `whatsapp` `#25D366`, `sand`, `cream`, `clay`, `charcoal`) and the fonts `display` = Playfair Display, `sans` = Inter. Avoid hardcoded hex values.
- **Media:** only add optimised copies to `public/`. Keep raw originals out of git.
- Full setup, structure, and deployment docs are in `README.md`.
