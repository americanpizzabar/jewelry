import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { currencyForCountry } from "./lib/currency";

const intlMiddleware = createMiddleware(routing);

/**
 * Two responsibilities:
 *  1. next-intl locale negotiation / prefixing.
 *  2. Geo-based default currency: read the edge geo country (Vercel provides
 *     `x-vercel-ip-country`) and stamp a `currency` cookie the client reads on
 *     first paint. The user can still override it from the header switcher.
 */
export default function middleware(request: NextRequest) {
  const response = intlMiddleware(request);

  if (!request.cookies.has("currency")) {
    const country = request.headers.get("x-vercel-ip-country") ?? "JP";
    response.cookies.set("currency", currencyForCountry(country), {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }

  return response;
}

export const config = {
  // Skip Next internals and static assets; run on everything else.
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
