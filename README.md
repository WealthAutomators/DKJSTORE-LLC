# DKJSTORE LLC

Next.js ecommerce storefront for **DKJSTORE LLC**.

DKJSTORE LLC — *Simple Living. Better Choices.* — is a Scandinavian-inspired lifestyle retailer for home, kitchen, beauty, electronics, and everyday essentials. Brand assets, colors, copy, and product data are data-driven, so the storefront can be re-themed without rewriting components.

## Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS v4
- shadcn/ui · Radix UI
- Framer Motion · Embla Carousel

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Images

Product and homepage imagery can be refreshed with Unsplash during local development only. Set `UNSPLASH_ACCESS_KEY` in `.env.local` (never commit the key), then run:

```bash
npm run images:products
npm run images:homepage
```
