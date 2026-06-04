"use client";

import { useTranslations } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";
import CurrencySwitcher from "./CurrencySwitcher";

const PAYMENTS = ["VISA", "Mastercard", "AMEX", "Apple Pay", "Google Pay"];

export default function Footer() {
  const t = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-gold/10 bg-ink-soft">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row">
          <div>
            <p className="font-serif text-3xl tracking-luxe text-radiance">
              {t("brand.name")}
            </p>
            <p className="mt-2 text-sm text-ivory/50">{t("footer.concept")}</p>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <p className="eyebrow mb-2">{t("footer.currency")}</p>
              <CurrencySwitcher />
            </div>
            <div>
              <p className="eyebrow mb-2">{t("footer.language")}</p>
              <LanguageSwitcher />
            </div>
          </div>

          <div>
            <p className="eyebrow mb-3">{t("footer.payments")}</p>
            <div className="flex flex-wrap gap-2">
              {PAYMENTS.map((p) => (
                <span
                  key={p}
                  className="rounded border border-ink-muted px-2.5 py-1 text-[11px] tracking-wide text-ivory/60"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="hairline my-10" />
        <p className="text-center text-xs tracking-wider text-ivory/40">
          © {year} {t("brand.name")}. {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}
