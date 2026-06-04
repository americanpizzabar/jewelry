import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("success");
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-serif text-7xl text-radiance">404</p>
      <p className="mt-4 text-ivory/60">— Page not found —</p>
      <Link
        href="/"
        className="mt-10 border border-gold/40 px-8 py-4 text-sm tracking-luxe text-ivory transition-colors hover:bg-gold/10"
      >
        {t("backHome")}
      </Link>
    </section>
  );
}
