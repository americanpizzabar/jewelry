"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// 3D scene is client-only (uses WebGL); load it without SSR.
const RingAssembly3D = dynamic(() => import("./RingAssembly3D"), { ssr: false });

gsap.registerPlugin(ScrollTrigger);

const STEP_KEYS = ["stone", "craft", "setting", "radiance"] as const;

/**
 * Storytelling scroll (spec §3-②): a pinned section where scrolling drives the
 * 3D ring assembling itself, while the "birth story" lines flow in and out in
 * sync. The shared `progress` ref is written by ScrollTrigger and read by the
 * R3F scene each frame.
 */
export default function StorytellingScroll() {
  const root = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const t = useTranslations("story");

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=320%",
          scrub: reduce ? false : 1,
          pin: pin.current,
          anticipatePin: 1,
          onUpdate: (self) => {
            progress.current = self.progress;
          },
        },
      });

      // Each story line rises, holds, then releases as the next takes over.
      STEP_KEYS.forEach((key, i) => {
        const el = `.story-step-${i}`;
        tl.fromTo(
          el,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" },
          i,
        );
        if (i < STEP_KEYS.length - 1) {
          tl.to(el, { opacity: 0, y: -30, duration: 0.6, ease: "power2.in" }, i + 0.7);
        }
      });
    },
    { scope: root },
  );

  return (
    <section id="story" ref={root} className="relative bg-ink">
      <div
        ref={pin}
        className="relative flex h-screen w-full items-center justify-center overflow-hidden"
      >
        {/* 3D ring */}
        <div className="absolute inset-0">
          <RingAssembly3D progressRef={progress} />
        </div>

        {/* Story overlay */}
        <div className="pointer-events-none relative z-10 mx-auto max-w-3xl px-6 text-center">
          <p className="eyebrow mb-12">{t("eyebrow")}</p>
          <div className="relative h-40">
            {STEP_KEYS.map((key, i) => (
              <p
                key={key}
                className={`story-step-${i} absolute inset-0 mx-auto flex items-center justify-center font-serif text-2xl leading-relaxed text-ivory/90 opacity-0 md:text-3xl`}
              >
                {t(`steps.${key}`)}
              </p>
            ))}
          </div>
        </div>

        {/* progress hairline */}
        <div className="absolute bottom-10 left-1/2 h-16 w-px -translate-x-1/2 bg-gold/20" />
      </div>
    </section>
  );
}
