// src/app/[lang]/products/page.tsx
// /products و /en/products و … فاقد صفحه مستقل هستند — به سکشن محصولات
// صفحه اصلی همان زبان هدایت می‌شود (جلوگیری از 404 و حفظ جریان کاربر)
import { redirect } from "next/navigation";
import { isLocale, localePath, type Locale } from "@/lib/i18n/locales";
import { notFound } from "next/navigation";

type PageProps = { params: Promise<{ lang: string }> };

export default async function ProductsIndexPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  redirect(localePath(locale, "/#products"));
}
