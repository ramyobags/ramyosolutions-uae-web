# Ramyo Labs L.L.C-FZ — Landing Page

Single-page landing site for **Ramyo Labs L.L.C-FZ** (Dubai, U.A.E.), built with:

- Next.js (App Router)
- Bun
- TypeScript (strict)
- Tailwind v4
- shadcn/ui + Radix

## Local development

```bash
bun install
bun run dev
```

Then open `http://localhost:3000`.

## SEO / Social previews

- `app/opengraph-image.tsx` and `app/twitter-image.tsx` generate social preview images via `next/og`.
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and `/robots.txt`.

### Site URL (recommended for production)

Set `NEXT_PUBLIC_SITE_URL` to your canonical domain so absolute URLs render correctly in metadata/sitemaps:

```bash
NEXT_PUBLIC_SITE_URL="https://your-domain.com"
```
