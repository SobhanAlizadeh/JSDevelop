import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { defaultLocale, prefixedLocales } from "@/lib/i18n/locales";

// ═══════════════════════════════════════════════════════════════
// Proxy (نام جدید middleware در Next 16) — دو وظیفه:
// ۱) سئو: کانونیکالیزیشن دامنه — www با ۳۰۸ به apex ریدایرکت می‌شود
// ۲) چندزبانه: فارسی (پیش‌فرض) بدون پیشوند روی ریشه؛ en/hy/tr با پیشوند
//    — /en/... و /hy/... و /tr/... بدون تغییر عبور می‌کنند (به app/[lang] می‌روند)
//    — /fa/... با ۳۰۱ به نسخه بدون پیشوند ریدایرکت می‌شود (جلوگیری از محتوای تکراری)
//    — بقیه مسیرها (/, /products/..., /games/...) با rewrite داخلی به /fa/...
//      رندر می‌شوند؛ URL مرورگر دست‌نخورده می‌ماند تا سئوی فعلی فارسی حفظ شود
// ═══════════════════════════════════════════════════════════════

function stripDefaultPrefix(pathname: string): string {
  const rest = pathname.slice(defaultLocale.length + 1); // حذف "/fa"
  return rest === "" ? "/" : rest;
}

export function proxy(request: NextRequest) {
  const host = request.headers.get("host") || "";
  const { pathname } = request.nextUrl;

  // ─── ۱) کانونیکالیزیشن دامنه: www → apex (۳۰۸ دائمی) ───
  if (host.startsWith("www.")) {
    const url = request.nextUrl.clone();
    url.host = host.slice(4);
    return NextResponse.redirect(url, 308);
  }

  const firstSegment = pathname.split("/")[1];

  // ─── ۲) مسیرهای زبانی پیشونددار en/hy/tr — مستقیم به app/[lang] ───
  if (prefixedLocales.includes(firstSegment as (typeof prefixedLocales)[number])) {
    return NextResponse.next();
  }

  // ─── ۳) /fa/... → ۳۰۱ به نسخه بدون پیشوند (کانونیکال فارسی بدون پیشوند است) ───
  if (firstSegment === defaultLocale) {
    const url = request.nextUrl.clone();
    url.pathname = stripDefaultPrefix(pathname);
    return NextResponse.redirect(url, 301);
  }

  // ─── ۴) بقیه مسیرها = فارسی؛ rewrite داخلی به /fa (URL تغییر نمی‌کند) ───
  const url = request.nextUrl.clone();
  url.pathname = `/fa${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

// همه مسیرها به‌جز دارایی‌های داخلی Next، فایل‌های پسونددار (sitemap.xml، robots.txt،
// ads.txt، تصاویر و …) و api — این‌ها باید با URL خودشان سرو شوند
export const config = {
  matcher: ["/((?!_next/|api/|.*\\..*).*)"],
};
