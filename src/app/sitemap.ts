// src/app/sitemap.ts
// نقشه سایت چندزبانه — همه صفحات × همه زبان‌ها
// هر ورودی alternates.languages دارد (hreflang در نقشه سایت طبق مشخصات گوگل):
// فارسی بدون پیشوند روی ریشه + x-default؛ en/hy/tr با پیشوند
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/metadata";
import { productsMeta, productPath } from "@/lib/products";
import { gamesMeta, gamePath } from "@/lib/games";
import { locales, localePath, type Locale } from "@/lib/i18n/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;

  /** مسیرهای خنثی از زبان — برای هر زبان یک URL با hreflang تولید می‌شود */
  const paths: { path: string; priority: number; changeFrequency: "weekly" | "monthly" }[] = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    // صفحات اختصاصی محصولات — کلمات‌کلیدی مستقل برای هر محصول
    ...productsMeta.map((p) => ({
      path: productPath(p),
      priority: 0.9,
      changeFrequency: "monthly" as const,
    })),
    // صفحه بازی‌ها + صفحات اختصاصی هر بازی — کلمات‌کلیدی دانلود بازی اندروید
    { path: "/games", priority: 0.9, changeFrequency: "weekly" },
    ...gamesMeta.map((g) => ({
      path: gamePath(g),
      priority: 0.8,
      changeFrequency: "monthly" as const,
    })),
  ];

  return paths.flatMap(({ path, priority, changeFrequency }) =>
    locales.map((locale: Locale) => ({
      url: `${baseUrl}${localePath(locale, path)}`,
      lastModified: new Date(),
      changeFrequency,
      priority,
      // hreflang برای هر URL در sitemap — گوگل با آن نسخه زبانی درست را ایندکس می‌کند
      alternates: {
        languages: {
          fa: `${baseUrl}${localePath("fa", path)}`,
          en: `${baseUrl}${localePath("en", path)}`,
          hy: `${baseUrl}${localePath("hy", path)}`,
          tr: `${baseUrl}${localePath("tr", path)}`,
          "x-default": `${baseUrl}${localePath("fa", path)}`,
        },
      },
    }))
  );
}
