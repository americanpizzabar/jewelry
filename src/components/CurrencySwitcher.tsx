"use client";

import { CURRENCIES, type Currency } from "@/lib/currency";
import { useCurrency } from "@/store/currency";

const ORDER: Currency[] = ["JPY", "USD"];

export default function CurrencySwitcher() {
  const currency = useCurrency((s) => s.currency);
  const setCurrency = useCurrency((s) => s.setCurrency);

  return (
    <div className="flex items-center gap-1 text-xs tracking-wider">
      {ORDER.map((c, i) => (
        <span key={c} className="flex items-center gap-1">
          {i > 0 && <span className="text-ink-muted">/</span>}
          <button
            type="button"
            onClick={() => setCurrency(c)}
            aria-current={c === currency}
            className={
              c === currency
                ? "text-gold"
                : "text-ivory/50 transition-colors hover:text-ivory"
            }
          >
            {CURRENCIES[c].symbol} {c}
          </button>
        </span>
      ))}
    </div>
  );
}
