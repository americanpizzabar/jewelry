"use client";

import { useEffect } from "react";
import type { Currency } from "@/lib/currency";
import { useCurrency } from "@/store/currency";

/**
 * Hydrates client stores with server-derived values. Right now that's just the
 * geo currency from the cookie, applied once on mount before first paint of any
 * price so we don't flash the wrong symbol.
 */
export default function Providers({
  initialCurrency,
  children,
}: {
  initialCurrency: Currency;
  children: React.ReactNode;
}) {
  const hydrate = useCurrency((s) => s.hydrate);

  useEffect(() => {
    hydrate(initialCurrency);
  }, [initialCurrency, hydrate]);

  return <>{children}</>;
}
