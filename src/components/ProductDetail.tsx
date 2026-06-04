"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { localize, type Product } from "@/lib/products";
import type { Locale } from "@/i18n/routing";
import GoldShineCard from "./GoldShineCard";
import AddToCartButton from "./AddToCartButton";
import Price from "./Price";

export default function ProductDetail({ product }: { product: Product }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("product");
  const name = localize(product.name, locale);

  return (
    <article className="px-6 pb-28 pt-32">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-2">
        {/* Interactive image */}
        <GoldShineCard stoneColor={product.stoneColor}>
          <div className="relative aspect-[4/5] w-full">
            <Image
              src={product.image}
              alt={name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </GoldShineCard>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <p className="eyebrow">{localize(product.tagline, locale)}</p>
          <h1 className="mt-4 font-serif text-4xl text-ivory md:text-5xl">{name}</h1>

          <Price
            amounts={product.price}
            className="mt-6 text-2xl font-light tracking-wider text-gold"
          />

          <dl className="mt-10 space-y-4 border-y border-gold/10 py-8 text-sm">
            <div className="flex justify-between">
              <dt className="text-ivory/50">{t("material")}</dt>
              <dd className="text-ivory">{localize(product.material, locale)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ivory/50">{t("stone")}</dt>
              <dd className="text-ivory">{localize(product.stone, locale)}</dd>
            </div>
          </dl>

          <div className="mt-8">
            <AddToCartButton product={product} name={name} />
          </div>

          <section className="mt-12">
            <p className="eyebrow mb-3">{t("story")}</p>
            <p className="font-serif text-lg leading-relaxed text-ivory/80">
              {localize(product.story, locale)}
            </p>
          </section>
        </div>
      </div>
    </article>
  );
}
