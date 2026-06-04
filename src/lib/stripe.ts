import "server-only";
import Stripe from "stripe";

/**
 * Lazily construct the Stripe client so the app can build and render without a
 * key configured (the checkout route returns a friendly error at request time
 * instead of crashing the whole server at import time).
 */
let cached: Stripe | null = null;

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error(
      "STRIPE_SECRET_KEY is not set. Copy .env.example to .env.local and add your keys.",
    );
  }
  if (!cached) {
    // Omit apiVersion to use the account's default pinned version.
    cached = new Stripe(key);
  }
  return cached;
}

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}
