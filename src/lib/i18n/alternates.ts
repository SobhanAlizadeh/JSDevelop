// src/lib/i18n/alternates.ts
// سازنده canonical + hreflang برای هر صفحه و هر زبان
// — canonical فارسی همیشه بدون پیشوند (URLهای فعلی حفظ می‌شوند)
// — x-default به نسخه فارسی (ریشه) اشاره می‌کند
import { siteConfig } from "@/lib/metadata";
import { locales, localePath, defaultLocale, type Locale } from "./locales";

export interface Alternates {
  canonical: string;
  languages: Record<string, string>;
}

/**
 * لینک‌های alternate برای صفحه با مسیر path در زبان locale.
 * path با «/» شروع می‌شود؛ برای هش‌دار: "/#products" (فارسی) و "/en#products" (انگلیسی)
 */
export function buildAlternates(locale: Locale, path: string): Alternates {
  const languages: Record<string, string> = {};
  for (const l of locales) {
    languages[l] = `${siteConfig.url}${localePath(l, path)}`;
  }
  // x-default — گوگل برای کاربران زبان‌های دیگر، نسخه پیش‌فرض (فارسی) را پیشنهاد می‌کند
  languages["x-default"] = `${siteConfig.url}${localePath(defaultLocale, path)}`;

  return {
    canonical: `${siteConfig.url}${localePath(locale, path)}`,
    languages,
  };
}
