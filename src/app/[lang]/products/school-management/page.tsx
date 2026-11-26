// src/app/[lang]/products/school-management/page.tsx
// صفحه اختصاصی محصول «سامانه مدیریت پیشرفته مدرسه» در هر زبان — کلمات‌کلیدی:
// سامانه مدیریت مدرسه، نرم‌افزار مدیریت مدرسه، کارنامه، حضور و غیاب
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/sections/ProductDetailView";
import {
  getProductBySlug,
  productPath,
  productSchemaJson,
  breadcrumbSchemaJson,
  faqSchemaJson,
} from "@/lib/products";
import { buildAlternates } from "@/lib/i18n/alternates";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { getDictionary } from "@/lib/i18n/get-dictionary";

type PageProps = { params: Promise<{ lang: string }> };

const product = (locale: Locale) => getProductBySlug(locale, "school-management")!;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const locale = lang as Locale;
  const p = product(locale);
  const alternates = buildAlternates(locale, productPath(p));

  return {
    title: { absolute: p.seoTitle },
    description: p.seoDescription,
    alternates,
    openGraph: {
      title: p.seoTitle,
      description: p.seoDescription,
      url: alternates.canonical,
      type: "website",
    },
  };
}

export default async function SchoolManagementPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const p = product(locale);
  const dict = getDictionary(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: productSchemaJson(p) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: breadcrumbSchemaJson(locale, p, {
            home: dict.productView.breadcrumbHome,
            products: dict.productView.breadcrumbProducts,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqSchemaJson(p.faqs) }}
      />
      <ProductDetailView product={p} view={dict.productView} locale={locale} />
    </>
  );
}
