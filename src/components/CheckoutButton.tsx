"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useCart } from "@/store/cart";
import { useCurrency } from "@/store/currency";

/**
 * Posts the cart to /api/checkout, which creates a Stripe Checkout Session
 * (Apple Pay / Google Pay / cards) and returns its URL to redirect to.
 */
export default function CheckoutButton() {
  const t = useTranslations("cart");
  const tc = useTranslations("checkout");
  const locale = useLocale();
  const items = useCart((s) => s.items);
  const currency = useCurrency((s) => s.currency);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function checkout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          currency,
          items: items.map((i) => ({ slug: i.slug, quantity: i.quantity })),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "checkout_failed");
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      throw new Error("no_url");
    } catch (e) {
      const msg = e instanceof Error ? e.message : "checkout_failed";
      setError(msg === "stripe_not_configured" ? tc("notConfigured") : tc("errorTitle"));
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={checkout}
        disabled={loading || items.length === 0}
        className="w-full bg-gold py-4 text-sm font-medium tracking-luxe text-ink transition-opacity hover:opacity-90 disabled:opacity-40"
      >
        {loading ? tc("processing") : t("checkout")}
      </button>
      {error && <p className="mt-3 text-center text-xs text-red-300">{error}</p>}
      <p className="mt-4 text-center text-[11px] leading-relaxed text-ivory/40">
        {t("secureNote")}
      </p>
    </div>
  );
}
