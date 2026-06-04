import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import { serialFromSessionId } from "@/lib/serial";

// Stripe signature verification needs the raw, unparsed body.
export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!isStripeConfigured()) {
    return NextResponse.json({ error: "stripe_not_configured" }, { status: 503 });
  }

  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get("stripe-signature");
  const raw = await request.text();

  const stripe = getStripe();
  let event: Stripe.Event;
  try {
    if (secret && signature) {
      event = stripe.webhooks.constructEvent(raw, signature, secret);
    } else {
      // No signing secret configured (e.g. local smoke test): parse loosely.
      event = JSON.parse(raw) as Stripe.Event;
    }
  } catch (err) {
    console.error("[webhook] signature verification failed", err);
    return NextResponse.json({ error: "invalid_signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const serial = serialFromSessionId(session.id);

    // The serial belongs on the order record. We stamp it onto the
    // PaymentIntent so it's queryable and can be merged into the receipt /
    // certificate PDF. Hook your transactional email here to attach the
    // serialised certificate of purchase to the confirmation message.
    try {
      if (session.payment_intent) {
        await stripe.paymentIntents.update(String(session.payment_intent), {
          metadata: { serial, certificate: "purchase" },
        });
      }
      console.info(
        `[webhook] order ${session.id} confirmed — certificate serial ${serial}`,
      );
      // TODO(integration): send certificate email, e.g. Resend/SendGrid with a
      // generated PDF embedding `serial`, the line items and the buyer details.
    } catch (err) {
      console.error("[webhook] failed to attach serial", err);
    }
  }

  return NextResponse.json({ received: true });
}
