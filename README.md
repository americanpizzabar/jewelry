# LUEUR — Fine Jewelry E-Commerce

> 静寂と輝き — **Minimal & Radiance**

A cinematic, bilingual (日本語 / English) fine-jewelry storefront where the
jewelry is always the hero: a blur-to-clear opening, a scroll-driven 3D ring
that assembles itself, interactive light on the stones, and a complete Stripe
checkout with serialised certificates of purchase.

Full feature/animation breakdown lives in **[SPEC.md](./SPEC.md)**.

## Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS · GSAP + ScrollTrigger ·
Three.js / React Three Fiber · Framer Motion · next-intl · Zustand · Stripe.

## Getting started

```bash
npm install
cp .env.example .env.local   # add your Stripe keys (optional for browsing)
npm run dev                  # http://localhost:3000  → redirects to /ja
```

The site runs without Stripe keys — only the checkout step requires them and
returns a friendly message until configured.

### Stripe (checkout + certificates)

```bash
# 1. Add keys to .env.local
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...      # from the command below

# 2. Forward webhooks locally
stripe listen --forward-to localhost:3000/api/webhook
```

On `checkout.session.completed` the webhook mints a serial number
(`LU-YYYY-XXXXXX`), attaches it to the PaymentIntent, and is the hook point for
emailing the certificate PDF. Stripe's own `invoice_creation` emails the receipt.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Dev server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |

## Project layout

```
src/
  app/[locale]/      Localized routes (home, collections, product, success)
  app/api/           Stripe checkout + webhook
  components/        UI + animations (Opening, StorytellingScroll, GoldShineCard…)
  i18n/              next-intl routing/navigation/request
  lib/               products catalog, currency, stripe, serial
  store/             Zustand cart + currency
  messages/          ja.json / en.json
```

## Swapping in Shopify Headless

The UI depends only on the `Product` shape in `src/lib/products.ts`. To use the
Shopify Storefront API instead of the bundled catalog, map its GraphQL response
into `Product[]` there — no UI changes required.

## Deploy

Optimised for **Vercel** (edge geo currency, image optimization, CDN). Set the
environment variables in the project dashboard and deploy.
