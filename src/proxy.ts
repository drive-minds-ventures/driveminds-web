import { NextResponse, type NextRequest } from "next/server";

const locales = ["mn", "en"] as const;

// Mongolian for visitors in Mongolia or with Mongolian in their browser languages;
// English for everyone else.
function getLocale(request: NextRequest) {
  const country = request.headers.get("x-vercel-ip-country");
  if (country === "MN") return "mn";
  const accept = request.headers.get("accept-language")?.toLowerCase() ?? "";
  if (/(^|,)\s*mn\b/.test(accept)) return "mn";
  return "en";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = locales.some(
    (l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`),
  );
  if (hasLocale) return;

  request.nextUrl.pathname = `/${getLocale(request)}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals and any path with a file extension (images, icons, etc.).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
