"use client";

import { create } from "zustand";
import type { Currency } from "@/lib/currency";

interface CurrencyState {
  currency: Currency;
  setCurrency: (c: Currency) => void;
  hydrate: (c: Currency) => void;
}

/**
 * Currency is initialised from the `currency` cookie (set by middleware from
 * edge geo) via <CurrencyProvider>, and can be overridden by the user from the
 * header switcher. We write the cookie back so the choice survives reloads.
 */
export const useCurrency = create<CurrencyState>((set) => ({
  currency: "JPY",
  setCurrency: (currency) => {
    if (typeof document !== "undefined") {
      document.cookie = `currency=${currency}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    }
    set({ currency });
  },
  hydrate: (currency) => set({ currency }),
}));
