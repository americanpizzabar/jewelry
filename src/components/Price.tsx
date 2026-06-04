"use client";

import { formatPrice, type Currency } from "@/lib/currency";
import { useCurrency } from "@/store/currency";

/**
 * Renders a price in the user's active currency. Prices are stored per-currency
 * in the catalog, so we just pick the matching amount and format it.
 */
export default function Price({
  amounts,
  className,
}: {
  amounts: Record<Currency, number>;
  className?: string;
}) {
  const currency = useCurrency((s) => s.currency);
  return <span className={className}>{formatPrice(amounts[currency], currency)}</span>;
}
