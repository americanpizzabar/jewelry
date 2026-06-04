import { NextRequest, NextResponse } from "next/server";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import { getProduct, localize } from "@/lib/products";
import { toStripeAmount, type Currency } from "@/lib/currency";
import type { Locale } from "@/i18n/routing";

interface Body {
  locale: Locale;
  currency: Currency;
  items: { slug: string; quantity: number }[];
}

export async function POST(request: NextRequest) {
  if (!isStripeConfigured()) {
    return NextResponse.json({ error: "stripe_not_configured" }, { status: 503 });
  }

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const { locale = "ja", currency = "JPY", items = [] } = body;
  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: "empty_cart" }, { status: 400 });
  }

  // Build line items from the server-side catalog — never trust client prices.
  const lineItems = items
    .map((item) => {
      const product = getProduct(item.slug);
      if (!product) return null;
      const qty = Math.max(1, Math.min(99, Math.floor(item.quantity)));
      return {
        quantity: qty,
        price_data: {
          currency: currency.toLowerCase(),
          unit_amount: toStripeAmount(product.price[currency], currency),
          product_data: {
            name: localize(product.name, locale),
            description: localize(product.tagline, locale),
            images: [product.image],
            metadata: { slug: product.slug },
          },
        },
      };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  if (lineItems.length === 0) {
    return NextResponse.json({ error: "no_valid_items" }, { status: 400 });
  }

  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ??
    request.headers.get("origin") ??
    `https://${request.headers.get("host")}`;

  try {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      // Apple Pay / Google Pay are surfaced automatically via the `card`
      // payment method on the hosted Checkout page.
      payment_method_types: ["card"],
      locale: locale === "ja" ? "ja" : "en",
      // Stripe emails a receipt automatically when this is set in test/live.
      invoice_creation: { enabled: true },
      success_url: `${origin}/${locale}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/${locale}/collections`,
      metadata: { locale },
    });

    return NextResponse.json({ url: session.url, id: session.id });
  } catch (err) {
    console.error("[checkout] stripe error", err);
    return NextResponse.json({ error: "stripe_error" }, { status: 500 });
  }
}
