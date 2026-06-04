"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { useCart } from "@/store/cart";
import { useCurrency } from "@/store/currency";
import { formatPrice } from "@/lib/currency";
import CheckoutButton from "./CheckoutButton";

export default function CartDrawer() {
  const t = useTranslations("cart");
  const { items, isOpen, close, remove, setQuantity, subtotal } = useCart();
  const currency = useCurrency((s) => s.currency);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Lock body scroll while open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
          />
          <motion.aside
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-ink-soft shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center justify-between border-b border-gold/10 px-6 py-5">
              <h2 className="font-serif text-xl tracking-wider text-ivory">{t("title")}</h2>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="text-ivory/60 transition-colors hover:text-gold"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <p className="mt-20 text-center text-sm text-ivory/50">{t("empty")}</p>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => (
                    <li key={item.slug} className="flex gap-4">
                      <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden bg-ink">
                        <Image src={item.image} alt={item.name} fill sizes="80px" className="object-cover" />
                      </div>
                      <div className="flex flex-1 flex-col">
                        <p className="font-serif text-ivory">{item.name}</p>
                        <p className="mt-1 text-sm text-gold">
                          {formatPrice(item.price, currency)}
                        </p>
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center border border-ink-muted">
                            <button
                              type="button"
                              className="px-3 py-1 text-ivory/70 hover:text-gold"
                              onClick={() => setQuantity(item.slug, item.quantity - 1)}
                            >
                              −
                            </button>
                            <span className="w-8 text-center text-sm text-ivory">{item.quantity}</span>
                            <button
                              type="button"
                              className="px-3 py-1 text-ivory/70 hover:text-gold"
                              onClick={() => setQuantity(item.slug, item.quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(item.slug)}
                            className="text-xs text-ivory/40 underline-offset-4 hover:text-ivory hover:underline"
                          >
                            {t("remove")}
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-gold/10 px-6 py-6">
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm tracking-wider text-ivory/70">{t("subtotal")}</span>
                  <span className="font-serif text-xl text-ivory">
                    {formatPrice(subtotal(), currency)}
                  </span>
                </div>
                <CheckoutButton />
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
