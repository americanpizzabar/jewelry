"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";
import CurrencySwitcher from "./CurrencySwitcher";
import CartButton from "./CartButton";

export default function Header() {
  const t = useTranslations();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-ink/80 backdrop-blur-md border-b border-gold/10"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-serif text-2xl tracking-luxe text-radiance"
          aria-label={t("brand.name")}
        >
          {t("brand.name")}
        </Link>

        <nav className="hidden items-center gap-8 text-sm tracking-wider text-ivory/80 md:flex">
          <Link href="/collections" className="transition-colors hover:text-gold">
            {t("nav.collections")}
          </Link>
          <Link href="/#story" className="transition-colors hover:text-gold">
            {t("nav.story")}
          </Link>
        </nav>

        <div className="flex items-center gap-5">
          <div className="hidden items-center gap-4 sm:flex">
            <CurrencySwitcher />
            <span className="h-3 w-px bg-ink-muted" />
            <LanguageSwitcher />
          </div>
          <CartButton />
        </div>
      </div>
    </header>
  );
}
