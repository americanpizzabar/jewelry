import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["ja", "en"],
  defaultLocale: "ja",
  // Prefix every locale (/ja, /en) so language is always explicit in the URL.
  localePrefix: "always",
});

export type Locale = (typeof routing.locales)[number];
