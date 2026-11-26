// src/app/[lang]/page.tsx
// صفحه اصلی در هر زبان — همه سکشن‌ها با دیکشنری همان زبان رندر می‌شوند
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ProductsSection } from "@/components/sections/ProductsSection";
import { GamesSection } from "@/components/sections/GamesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { buildAlternates } from "@/lib/i18n/alternates";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { getDictionary } from "@/lib/i18n/get-dictionary";
import { SceneWrapper } from "@/components/three/SceneWrapper";

type PageProps = { params: Promise<{ lang: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const locale = lang as Locale;
  const dict = getDictionary(locale);
  const alternates = buildAlternates(locale, "/");

  return {
    description: dict.meta.description,
    alternates,
    openGraph: {
      url: alternates.canonical,
      title: dict.meta.title,
      description: dict.meta.description,
    },
  };
}

export default async function HomePage({ params }: PageProps) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      {/* 🌟 صحنه سه‌بعدی به عنوان پس‌زمینه ثابت کل صفحه */}
      <SceneWrapper />

      {/* تمام بخش‌ها relative و z-10 هستند تا روی بوم سه‌بعدی قرار بگیرند */}
      <main className="relative z-10 overflow-x-hidden">
        <HeroSection hero={dict.hero} />
        <StatsSection stats={dict.stats} />
        <ServicesSection services={dict.services} />
        <ProductsSection locale={locale} ui={dict.productsSection} />
        <GamesSection locale={locale} ui={dict.gamesSection} />
        <AboutSection about={dict.about} />
        <FAQSection faq={dict.faq} waMessage={dict.contact.waMessage} />
        <ContactSection contact={dict.contact} />
      </main>
    </>
  );
}
