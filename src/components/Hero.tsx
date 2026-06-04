"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Link } from "@/i18n/navigation";

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const t = useTranslations("hero");

  useGSAP(
    () => {
      gsap.fromTo(
        ".hero-stagger",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: "power3.out",
          stagger: 0.18,
          delay: 0.3,
        },
      );
      // Slow, breathing zoom on the backdrop.
      gsap.to(".hero-bg", { scale: 1.08, duration: 12, ease: "none", repeat: -1, yoyo: true });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div
        className="hero-bg absolute inset-0 bg-cover bg-center will-change-transform"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=2000&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/40 to-ink" />

      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <p className="hero-stagger eyebrow">{t("eyebrow")}</p>
        <h1 className="hero-stagger mt-6 whitespace-pre-line font-serif text-5xl font-light leading-tight text-ivory md:text-7xl">
          {t("title")}
        </h1>
        <p className="hero-stagger mx-auto mt-6 max-w-xl text-base text-ivory/70 md:text-lg">
          {t("subtitle")}
        </p>
        <div className="hero-stagger mt-10">
          <Link
            href="/collections"
            className="group inline-flex items-center gap-3 border border-gold/40 px-8 py-4 text-sm tracking-luxe text-ivory transition-colors hover:border-gold hover:bg-gold/10"
          >
            {t("cta")}
            <span className="transition-transform group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <span className="block h-12 w-px animate-pulse bg-gradient-to-b from-gold/0 via-gold/60 to-gold/0" />
      </div>
    </section>
  );
}
