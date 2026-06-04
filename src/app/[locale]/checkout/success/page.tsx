import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { serialFromSessionId } from "@/lib/serial";
import ClearCartOnMount from "@/components/ClearCartOnMount";

export default async function SuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { locale } = await params;
  const { session_id } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "success" });

  const serial = session_id ? serialFromSessionId(session_id) : null;

  return (
    <section className="flex min-h-screen items-center justify-center px-6 pt-20">
      <ClearCartOnMount />
      <div className="max-w-lg text-center">
        {/* radiant check */}
        <div className="mx-auto mb-10 flex h-20 w-20 items-center justify-center rounded-full border border-gold/40">
          <span className="text-3xl text-gold">✦</span>
        </div>

        <h1 className="font-serif text-4xl text-ivory md:text-5xl">{t("title")}</h1>
        <p className="mt-5 leading-relaxed text-ivory/60">{t("subtitle")}</p>

        {serial && (
          <div className="mt-10 border-y border-gold/10 py-6">
            <p className="eyebrow">{t("serial")}</p>
            <p className="mt-2 font-serif text-2xl tracking-luxe text-radiance">{serial}</p>
            {session_id && (
              <p className="mt-4 text-xs text-ivory/40">
                {t("orderRef")}: {session_id.slice(0, 24)}…
              </p>
            )}
          </div>
        )}

        <Link
          href="/"
          className="mt-12 inline-block border border-gold/40 px-8 py-4 text-sm tracking-luxe text-ivory transition-colors hover:bg-gold/10"
        >
          {t("backHome")}
        </Link>
      </div>
    </section>
  );
}
