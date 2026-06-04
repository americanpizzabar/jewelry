"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive light (spec §3-③): as the pointer moves across the piece — or the
 * phone is tilted — a specular highlight sweeps the surface and the stone's
 * inclusions catch the light. Implemented with two layered radial gradients
 * (a warm gold sheen + a cool sparkle) plus a gentle parallax tilt.
 */
export default function GoldShineCard({
  children,
  stoneColor,
}: {
  children: React.ReactNode;
  stoneColor: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const sheen = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const glow = sheen.current;
    if (!el || !glow) return;

    let raf = 0;
    const apply = (px: number, py: number) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        // px/py are 0..1 across the card.
        const rx = (py - 0.5) * -8; // tilt up/down
        const ry = (px - 0.5) * 8; // tilt left/right
        el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        glow.style.background = `radial-gradient(420px circle at ${px * 100}% ${py * 100}%, rgba(248,243,238,0.35), transparent 45%), radial-gradient(220px circle at ${px * 100}% ${py * 100}%, ${stoneColor}55, transparent 40%)`;
      });
    };

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      apply((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
    };
    const onLeave = () => {
      el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
      glow.style.background = "transparent";
    };
    const onTilt = (e: DeviceOrientationEvent) => {
      const gx = Math.min(Math.max((e.gamma ?? 0) / 45, -1), 1); // left/right
      const gy = Math.min(Math.max((e.beta ?? 0) / 45, -1), 1); // front/back
      apply((gx + 1) / 2, (gy + 1) / 2);
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    window.addEventListener("deviceorientation", onTilt);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("deviceorientation", onTilt);
      cancelAnimationFrame(raf);
    };
  }, [stoneColor]);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden transition-transform duration-300 ease-out will-change-transform"
    >
      {children}
      <div ref={sheen} className="pointer-events-none absolute inset-0 mix-blend-screen" />
    </div>
  );
}
