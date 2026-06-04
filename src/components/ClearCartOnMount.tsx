"use client";

import { useEffect } from "react";
import { useCart } from "@/store/cart";

/** Empties the cart once the order is confirmed. */
export default function ClearCartOnMount() {
  const clear = useCart((s) => s.clear);
  useEffect(() => {
    clear();
  }, [clear]);
  return null;
}
