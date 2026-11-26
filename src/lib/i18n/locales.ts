// src/lib/i18n/locales.ts
// هسته چندزبانه شدن سایت — تک منبع حقیقت زبان‌ها
// ساختار URL: فارسی (پیش‌فرض) بدون پیشوند روی ریشه (/ و /products/... و /games/...)
// و سه زبان دیگر با پیشوند /en و /hy و /tr
// این الگو سئوی فعلی فارسی را حفظ می‌کند (URLهای موجود تغییر نمی‌کنند) و
// نسخه‌های جدید زبانی با hreflang به نسخه فارسی وصل می‌شوند.

export const locales = ["fa", "en", "hy", "tr"] as const;

export type Locale = (typeof locales)[number];

/** زبان پیش‌فرض — روی ریشه دامنه بدون پیشوند سرو می‌شود */
export const defaultLocale: Locale = "fa";

/** زبان‌هایی که مسیرشان پیشوند دارد (به‌جز پیش‌فرض) */
export const prefixedLocales: Locale[] = ["en", "hy", "tr"];

export const localeMeta: Record<
  Locale,
  {
    /** نام بومی زبان برای سوییچر */
    nativeName: string;
    /** جهت متن */
    dir: "rtl" | "ltr";
    /** مقدار <html lang> */
    htmlLang: string;
    /** مقدار hreflang در لینک alternate */
    hreflang: string;
    /** مقدار og:locale */
    openGraphLocale: string;
    /** مقدار inLanguage در اسکیمای WebSite */
    schemaLanguage: string;
  }
> = {
  fa: {
    nativeName: "فارسی",
    dir: "rtl",
    htmlLang: "fa",
    hreflang: "fa",
    openGraphLocale: "fa_IR",
    schemaLanguage: "fa-IR",
  },
  en: {
    nativeName: "English",
    dir: "ltr",
    htmlLang: "en",
    hreflang: "en",
    openGraphLocale: "en_US",
    schemaLanguage: "en-US",
  },
  hy: {
    nativeName: "Հայերեն",
    dir: "ltr",
    htmlLang: "hy",
    hreflang: "hy",
    openGraphLocale: "hy_AM",
    schemaLanguage: "hy_AM",
  },
  tr: {
    nativeName: "Türkçe",
    dir: "ltr",
    htmlLang: "tr",
    hreflang: "tr",
    openGraphLocale: "tr_TR",
    schemaLanguage: "tr-TR",
  },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** پیشوند مسیر برای زبان داده‌شده — فارسی بدون پیشوند */
export function localePrefix(locale: Locale): string {
  return locale === defaultLocale ? "" : `/${locale}`;
}

/**
 * مسیر کامل یک صفحه در زبان داده‌شده.
 * path باید با «/» شروع شود (مثل «/games» یا «/products/school-management»)
 * — اسلش انتهایی حذف می‌شود تا کانونیکال‌ها یکدست باشند (/en نه /en/)
 * برای لینک‌های با هش، هش را به انتهای مسیر می‌چسباند: localePath("en", "/#contact") → "/en#contact"
 */
export function localePath(locale: Locale, path: string): string {
  // حذف اسلش انتهایی (به‌جز ریشه «/») برای یکدستی کانونیکال‌ها
  const normalized =
    path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
  const hashIndex = normalized.indexOf("#");
  if (hashIndex === -1) {
    // ریشه «/» → فقط پیشوند (en → /en، fa → /) بدون اسلش انتهایی
    if (normalized === "/") {
      return localePrefix(locale) || "/";
    }
    const withPrefix = `${localePrefix(locale)}${normalized}`;
    return withPrefix === "" ? "/" : withPrefix;
  }
  const base = normalized.slice(0, hashIndex);
  const hash = normalized.slice(hashIndex);
  // ریشه با هش (/#contact) → /en#contact یا /#contact
  if (base === "/") {
    return `${localePrefix(locale)}${hash}`;
  }
  const prefixed = `${localePrefix(locale)}${base}`;
  return (prefixed === "" ? "/" : prefixed) + hash;
}

/** استخراج زبان از مسیر URL — برای سوییچر زبان و proxy */
export function localeFromPathname(pathname: string): Locale {
  const segment = pathname.split("/")[1];
  return isLocale(segment) && segment !== defaultLocale ? segment : defaultLocale;
}

/** حذف پیشوند زبان از مسیر (مسیر «خنثی» بدون زبان) */
export function stripLocaleFromPathname(pathname: string): string {
  const segment = pathname.split("/")[1];
  if (isLocale(segment) && segment !== defaultLocale) {
    const rest = pathname.slice(segment.length + 1);
    return `/${rest}`;
  }
  return pathname;
}
