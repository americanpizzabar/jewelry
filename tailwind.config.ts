import type { Config } from "tailwindcss";

/**
 * Design system for "Minimal & Radiance / 静寂と輝き".
 * Deep black + refined off-white canvas, with a restrained 18K gold accent
 * reserved for thin lines, shadows and hover states so the stones stay the hero.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0a0a0b", // deep black
          soft: "#141416",
          muted: "#2a2a2e",
        },
        ivory: {
          DEFAULT: "#f6f3ee", // refined off-white
          soft: "#efeae1",
        },
        gold: {
          DEFAULT: "#c8a24c", // 18K gold accent
          soft: "#d8be86",
          deep: "#9c7a2f",
        },
      },
      fontFamily: {
        // Serif for English elegance, modern gothic for Japanese readability.
        serif: ["var(--font-serif)", "Cormorant Garamond", "serif"],
        sans: ["var(--font-sans)", "Noto Sans JP", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        luxe: "0.22em",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 1s cubic-bezier(0.16, 1, 0.3, 1) both",
        shimmer: "shimmer 6s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
