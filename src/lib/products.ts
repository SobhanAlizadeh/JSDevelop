// src/lib/products.ts
// ساختار ثابت محصولات JSDevelop (اسلاگ، آیکون، URL، دامنه) — محتوای متنی
// هر محصول per-locale در src/lib/i18n/dictionaries/*.ts نگهداری می‌شود و
// با getProduct() ادغام می‌شود تا ProductsSection و صفحات اختصاصی از
// یک شیء کامل استفاده کنند.

import { siteConfig } from "@/lib/metadata";
import { getDictionary, type Locale } from "@/lib/i18n/get-dictionary";
import type { ProductContent } from "@/lib/i18n/types";

export interface ProductMeta {
  slug: string;
  icon: string;
  /** کلید دیکشنری برای محتوای این محصول */
  dictKey: "schoolManagement" | "clinicAiAssistant";
  domain: string;
  url: string;
  applicationCategory: "EducationalApplication" | "BusinessApplication";
}

export const productsMeta: ProductMeta[] = [
  {
    slug: "school-management",
    icon: "graduation-cap",
    dictKey: "schoolManagement",
    domain: "school.jsdevelop.ir",
    url: "https://school.jsdevelop.ir/",
    applicationCategory: "EducationalApplication",
  },
  {
    slug: "clinic-ai-assistant",
    icon: "bot",
    dictKey: "clinicAiAssistant",
    domain: "takrah.top",
    url: "https://takrah.top/packages",
    applicationCategory: "BusinessApplication",
  },
];

/** محصول کامل (ساختار + محتوای زبان داده‌شده) — همان شکل قدیمی Product */
export interface Product extends ProductMeta, ProductContent {}

export function getProductBySlug(
  locale: Locale,
  slug: string
): Product | undefined {
  const meta = productsMeta.find((p) => p.slug === slug);
  if (!meta) return undefined;
  const content = getDictionary(locale).products[meta.dictKey];
  return { ...meta, ...content };
}

export function getProduct(locale: Locale, dictKey: ProductMeta["dictKey"]): Product {
  const meta = productsMeta.find((p) => p.dictKey === dictKey)!;
  const content = getDictionary(locale).products[dictKey];
  return { ...meta, ...content };
}

/** همه محصولات کامل به ترتیب ساختاری */
export function getProductsWithContent(locale: Locale): Product[] {
  return productsMeta.map((meta) => ({
    ...meta,
    ...getDictionary(locale).products[meta.dictKey],
  }));
}

/** مسیر کامل صفحه اختصاصی محصول */
export function productPath(product: Pick<ProductMeta, "slug">): string {
  return `/products/${product.slug}`;
}

// اسکیمای SoftwareApplication برای صفحه اختصاصی هر محصول — بدون invent قیمت
export function productSchemaJson(product: Product): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.title,
    url: product.url,
    description: product.description,
    applicationCategory: product.applicationCategory,
    operatingSystem: "Web",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  });
}

// اسکیمای ItemList برای سکشن محصولات صفحه اصلی
export function productsListSchemaJson(locale: Locale): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} — ${getDictionary(locale).footer.productsTitle}`,
    itemListElement: getProductsWithContent(locale).map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "SoftwareApplication",
        name: product.title,
        url: product.url,
        description: product.description,
        applicationCategory: product.applicationCategory,
        operatingSystem: "Web",
        publisher: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
      },
    })),
  });
}

// اسکیمای BreadcrumbList — مسیر: خانه ← محصولات ← محصول
export function breadcrumbSchemaJson(
  locale: Locale,
  product: Product,
  labels: { home: string; products: string }
): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: labels.home, item: siteConfig.url },
      {
        "@type": "ListItem",
        position: 2,
        name: labels.products,
        item: `${siteConfig.url}/#products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.title,
        item: `${siteConfig.url}${productPath(product)}`,
      },
    ],
  });
}

// اسکیمای FAQPage محتوای صفحه اختصاصی — مطابق خط‌مشی گوگل متن کامل تکرار می‌شود
export function faqSchemaJson(faqs: Product["faqs"]): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  });
}
