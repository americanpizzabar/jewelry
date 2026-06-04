import Link from "next/link";
import "./globals.css";

// Catches paths outside any locale (e.g. unmatched root requests).
export default function GlobalNotFound() {
  return (
    <html lang="ja">
      <body className="flex min-h-screen flex-col items-center justify-center bg-ink text-ivory">
        <p className="font-serif text-6xl text-gold">404</p>
        <Link
          href="/ja"
          className="mt-8 border border-gold/40 px-6 py-3 text-sm tracking-widest"
        >
          LUEUR — Home
        </Link>
      </body>
    </html>
  );
}
