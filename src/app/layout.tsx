import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "LUEUR — Fine Jewelry",
    template: "%s — LUEUR",
  },
  description:
    "Minimal & Radiance / 静寂と輝き. Natural stones and 18K gold, woven into a single piece for a lifetime.",
};

// The locale segment ([locale]/layout.tsx) renders the real <html>/<body>
// shell so next-intl can stamp the correct lang attribute. This root layout
// just forwards children (required by the App Router).
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
