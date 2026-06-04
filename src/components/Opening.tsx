"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

/**
 * Opening sequence (spec §3-①): on first visit per session the brand mark
 * fades + scales up as if light is breaking in, while the backdrop resolves
 * from blur to clear. Shown once per session (sessionStorage), and skipped
 * entirely for users who prefer reduced motion.
 */
export default function Opening() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(() => {
    if (typeof window === "undefined") return false;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
    return sessionStorage.getItem("lueur-opening") === "seen";
  });
  const t = useTranslations();

  useGSAP(
    () => {
      if (done) return;
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem("lueur-opening", "seen");
        },
      });

      tl.fromTo(
        ".opening-bg",
        { filter: "blur(28px)", scale: 1.15, opacity: 0.4 },
        { filter: "blur(0px)", scale: 1, opacity: 1, duration: 2.6, ease: "power2.out" },
      )
        .fromTo(
          ".opening-logo",
          { opacity: 0, scale: 0.82, letterSpacing: "0.05em" },
          { opacity: 1, scale: 1, letterSpacing: "0.3em", duration: 2, ease: "power3.out" },
          0.5,
        )
        .fromTo(
          ".opening-line",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: "power2.inOut" },
          1.4,
        )
        .fromTo(
          ".opening-tag",
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 1, ease: "power2.out" },
          1.8,
        )
        .to(root.current, { autoAlpha: 0, duration: 1, ease: "power2.inOut", delay: 1.1 })
        .add(() => setDone(true));
    },
    { scope: root, dependencies: [done] },
  );

  if (done) return null;

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-ink"
    >
      <div
        className="opening-bg absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url(https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=2000&q=80)",
        }}
      />
      <div className="absolute inset-0 bg-ink/70" />
      <div className="relative flex flex-col items-center">
        <h1 className="opening-logo font-serif text-5xl text-ivory md:text-7xl">
          {t("brand.name")}
        </h1>
        <span className="opening-line my-5 h-px w-32 origin-center bg-gold/70" />
        <p className="opening-tag font-serif text-lg tracking-luxe text-gold/90">
          {t("brand.tagline")}
        </p>
      </div>
    </div>
  );
}
