// src/app/[lang]/layout.tsx
// Root layout چندزبانه — طبق الگوی رسمی Next.js برای i18n، layout اصلی داخل
// سگمنت [lang] است و <html lang> را به‌ازای هر زبان درست تنظیم می‌کند.
// فارسی: dir=rtl (بدون پیشوند روی ریشه با rewrite proxy)؛ en/hy/tr: dir=ltr
import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Vazirmatn, Space_Grotesk, Noto_Sans_Armenian } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { siteConfig, verification } from "@/lib/metadata";
import "../globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { GoogleAnalytics } from "@/components/analytics/Analytics";
import {
  isLocale,
  localeMeta,
  localePrefix,
  type Locale,
} from "@/lib/i18n/locales";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { notFound } from "next/navigation";

// فونت فارسی — عربی + لاتین + لاتین‌گسترده (لاتین‌گسترده برای حروف ترکی: ş ğ ı)
const vazir = Vazirmatn({
  subsets: ["arabic", "latin", "latin-ext"],
  // فقط وزن‌های واقعاً استفاده‌شده: ۴۰۰ (بدنه)، ۷۰۰ (بولد)، ۹۰۰ (بلک)
  weight: ["400", "700", "900"],
  variable: "--font-vazir",
  display: "swap",
  preload: true,
});

// فونت ارمنی — فقط برای نسخه hy؛ preload:false تا صفحات fa/en/tr را سنگین نکند
// (globals.css در html[lang="hy"] این فونت را در ابتدای زنجیره می‌گذارد)
const notoArmenian = Noto_Sans_Armenian({
  subsets: ["armenian"],
  weight: ["400", "700", "900"],
  variable: "--font-noto-armenian",
  display: "swap",
  preload: false,
});

// فونت انگلیسی برای شرکا — preload:false چون فقط در مارکی شرکا استفاده می‌شود
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eeeeee" },
    { media: "(prefers-color-scheme: dark)", color: "#030712" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

/** SSG برای هر ۴ زبان؛ زبان‌های ناشناخته → 404 (global-not-found) */
export function generateStaticParams() {
  return [{ lang: "fa" }, { lang: "en" }, { lang: "hy" }, { lang: "tr" }];
}

export const dynamicParams = false;

type LayoutProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({
  params,
}: LayoutProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const meta = localeMeta[locale];

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: dict.meta.title,
      template: `%s | ${siteConfig.name}`,
    },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    authors: [{ name: "JSDevelop", url: siteConfig.url }],
    creator: "JSDevelop",
    publisher: "JSDevelop",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      type: "website",
      locale: meta.openGraphLocale,
      url: `${siteConfig.url}${localePrefix(locale) || "/"}`,
      siteName: siteConfig.name,
      title: dict.meta.title,
      description: dict.meta.description,
      alternateLocale: localePrefix(locale)
        ? ["fa_IR"]
        : ["en_US", "hy_AM", "tr_TR"],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      creator: siteConfig.twitter,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const meta = localeMeta[locale];
  const dict = getDictionary(locale);

  // JSON-LD Schema — ProfessionalService (زیرمجموعه LocalBusiness/Organization)
  // برای سئوی محلی؛ توضیحات و کاتالوگ خدمات به زبان همین نسخه
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#business`,
    name: "JSDevelop",
    alternateName: dict.schema.alternateName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    image: `${siteConfig.url}/opengraph-image`,
    description: dict.meta.description,
    foundingDate: siteConfig.founded,
    telephone: siteConfig.phone,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Tehran",
      addressCountry: "IR",
      streetAddress: siteConfig.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 35.7626,
      longitude: 51.4231,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Saturday",
          "Sunday",
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
        ],
        opens: "09:00",
        closes: "18:00",
      },
    ],
    areaServed: {
      "@type": "Country",
      name: "Iran",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      contactType: "customer service",
      availableLanguage: ["Persian", "English", "Armenian", "Turkish"],
    },
    sameAs: ["https://x.com/jsdevelop", "https://wa.me/989229033102"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: dict.schema.catalogName,
      itemListElement: dict.schema.catalogServices.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service,
          areaServed: "IR",
        },
      })),
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    inLanguage: meta.schemaLanguage,
  };

  return (
    <html
      lang={meta.htmlLang}
      dir={meta.dir}
      className={`${vazir.variable} ${notoArmenian.variable} ${spaceGrotesk.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.webmanifest" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(serviceSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
      </head>

      <body
        className={`${vazir.className} antialiased bg-background text-foreground selection:bg-primary selection:text-white`}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          {/* Google Analytics — فقط وقتی NEXT_PUBLIC_GA_ID در env ست شده باشد لود می‌شود */}
          <Suspense fallback={null}>
            {process.env.NEXT_PUBLIC_GA_ID && (
              <GoogleAnalytics GA_MEASUREMENT_ID={process.env.NEXT_PUBLIC_GA_ID} />
            )}
          </Suspense>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:start-4 focus:z-50 focus:bg-primary focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
          >
            {dict.layout.skipToContent}
          </a>

          <Header locale={locale} dict={dict} />
          <main id="main-content" className="overflow-x-hidden">
            {children}
          </main>
          <Footer locale={locale} dict={dict} />
        </ThemeProvider>
      </body>
    </html>
  );
}
