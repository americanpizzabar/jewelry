"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { localize, type Product } from "@/lib/products";
import type { Locale } from "@/i18n/routing";
import Price from "./Price";

export default function ProductCard({ product }: { product: Product }) {
  const locale = useLocale() as Locale;

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-soft">
        <Image
          src={product.image}
          alt={localize(product.name, locale)}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {/* gold hairline reveal on hover */}
        <span className="absolute bottom-0 left-0 h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
      </div>
      <div className="mt-5 text-center">
        <h3 className="font-serif text-xl text-ivory">{localize(product.name, locale)}</h3>
        <p className="mt-1 text-sm text-ivory/50">{localize(product.tagline, locale)}</p>
        <Price amounts={product.price} className="mt-3 inline-block text-sm tracking-wider text-gold" />
      </div>
    </Link>
  );
}
