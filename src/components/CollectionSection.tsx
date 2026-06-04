"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { PRODUCTS } from "@/lib/products";
import ProductCard from "./ProductCard";

gsap.registerPlugin(ScrollTrigger);

export default function CollectionSection({ heading = true }: { heading?: boolean }) {
  const root = useRef<HTMLElement>(null);
  const t = useTranslations("collection");

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>(".collection-item").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            delay: (i % 3) * 0.12,
            scrollTrigger: { trigger: el, start: "top 85%" },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="bg-ink px-6 py-28">
      <div className="mx-auto max-w-7xl">
        {heading && (
          <div className="mb-16 text-center">
            <p className="eyebrow">{t("eyebrow")}</p>
            <h2 className="mt-4 font-serif text-4xl text-ivory md:text-5xl">{t("title")}</h2>
            <p className="mt-4 text-ivory/50">{t("subtitle")}</p>
          </div>
        )}
        <div className="grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((p) => (
            <div key={p.slug} className="collection-item">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
