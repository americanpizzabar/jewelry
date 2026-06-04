"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/store/cart";

/**
 * Header cart trigger. The bag icon carries the live item count; the small
 * `data-cart-target` attribute is used by the add-to-cart particle animation
 * as the point particles fly toward.
 */
export default function CartButton() {
  const count = useCart((s) => s.items.reduce((n, i) => n + i.quantity, 0));
  const open = useCart((s) => s.open);

  // Avoid hydration mismatch: the persisted count is only known on the client.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <button
      type="button"
      onClick={open}
      data-cart-target
      aria-label="Cart"
      className="relative text-ivory/80 transition-colors hover:text-gold"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M6 7h12l-1 13H7L6 7z" />
        <path d="M9 7a3 3 0 0 1 6 0" />
      </svg>
      {mounted && count > 0 && (
        <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-medium text-ink">
          {count}
        </span>
      )}
    </button>
  );
}
