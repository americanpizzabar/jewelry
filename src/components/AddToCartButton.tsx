"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { useCart } from "@/store/cart";
import { useCurrency } from "@/store/currency";
import type { Product } from "@/lib/products";

/**
 * Add to cart with the particle micro-interaction (spec §3-③): on click, gold
 * particles burst from the button and are drawn into the header cart icon
 * (the element marked `data-cart-target`), then the item is added.
 */
export default function AddToCartButton({
  product,
  name,
}: {
  product: Product;
  name: string;
}) {
  const t = useTranslations("product");
  const add = useCart((s) => s.add);
  const currency = useCurrency((s) => s.currency);
  const btn = useRef<HTMLButtonElement>(null);
  const [added, setAdded] = useState(false);

  function fly() {
    const button = btn.current;
    const target = document.querySelector<HTMLElement>("[data-cart-target]");
    if (!button) return;

    const start = button.getBoundingClientRect();
    const end = target?.getBoundingClientRect();
    const ox = start.left + start.width / 2;
    const oy = start.top + start.height / 2;
    const tx = end ? end.left + end.width / 2 : ox;
    const ty = end ? end.top + end.height / 2 : oy - 200;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = reduce ? 0 : 14;

    for (let i = 0; i < count; i++) {
      const dot = document.createElement("span");
      dot.style.cssText = `position:fixed;left:${ox}px;top:${oy}px;width:7px;height:7px;border-radius:9999px;background:radial-gradient(circle,#f6f3ee,#c8a24c);box-shadow:0 0 8px #c8a24c;pointer-events:none;z-index:200;`;
      document.body.appendChild(dot);

      const burstX = ox + (Math.random() - 0.5) * 140;
      const burstY = oy + (Math.random() - 0.5) * 140;

      gsap
        .timeline({ onComplete: () => dot.remove() })
        .to(dot, { left: burstX, top: burstY, duration: 0.35, ease: "power2.out" })
        .to(
          dot,
          {
            left: tx,
            top: ty,
            scale: 0.2,
            opacity: 0,
            duration: 0.7,
            ease: "power2.in",
            delay: i * 0.012,
          },
        );
    }

    // little pop on the cart icon
    if (target && !reduce) {
      gsap.fromTo(
        target,
        { scale: 1 },
        { scale: 1.3, duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out", delay: 0.5 },
      );
    }
  }

  function onClick() {
    fly();
    add({
      slug: product.slug,
      name,
      image: product.image,
      price: product.price[currency],
      currency,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  return (
    <button
      ref={btn}
      type="button"
      onClick={onClick}
      className="group relative w-full overflow-hidden border border-gold/50 bg-gold/5 px-8 py-4 text-sm tracking-luxe text-ivory transition-colors hover:bg-gold/15"
    >
      <span className="relative z-10">{added ? t("added") : t("addToCart")}</span>
    </button>
  );
}
