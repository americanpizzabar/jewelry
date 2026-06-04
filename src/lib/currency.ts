export type Currency = "JPY" | "USD";

export const CURRENCIES: Record<
  Currency,
  { symbol: string; label: string; zeroDecimal: boolean }
> = {
  // JPY is a Stripe zero-decimal currency (amounts are whole yen).
  JPY: { symbol: "¥", label: "日本円", zeroDecimal: true },
  USD: { symbol: "$", label: "US Dollar", zeroDecimal: false },
};

/**
 * Map an ISO-3166 alpha-2 country to a storefront currency.
 * Japan → JPY, everything else defaults to USD.
 */
export function currencyForCountry(country: string | null | undefined): Currency {
  return country?.toUpperCase() === "JP" ? "JPY" : "USD";
}

/**
 * Format a price for display. Prices are stored per-currency in the catalog
 * (no live FX) so luxury price points stay intentional, e.g. ¥180,000 / $1,280.
 */
export function formatPrice(amount: number, currency: Currency): string {
  const { zeroDecimal } = CURRENCIES[currency];
  return new Intl.NumberFormat(currency === "JPY" ? "ja-JP" : "en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: zeroDecimal ? 0 : 2,
    maximumFractionDigits: zeroDecimal ? 0 : 2,
  }).format(amount);
}

/**
 * Convert a display amount into the integer minor unit Stripe expects
 * (cents for USD, whole yen for JPY).
 */
export function toStripeAmount(amount: number, currency: Currency): number {
  return CURRENCIES[currency].zeroDecimal
    ? Math.round(amount)
    : Math.round(amount * 100);
}
