// src/app/[lang]/games/[slug]/page.tsx
// صفحه اختصاصی هر بازی در هر زبان — به‌صورت استاتیک برای ۴ بازی × ۴ زبان
// (generateStaticParams + dynamicParams=false) تا خروجی SSG و سئو کامل باشد.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GameDetailView } from "@/components/sections/GameDetailView";
import {
  gamesMeta,
  getGameBySlug,
  gamePath,
  gameSchemaJson,
  gameBreadcrumbSchemaJson,
  gameFaqSchemaJson,
} from "@/lib/games";
import { buildAlternates } from "@/lib/i18n/alternates";
import { isLocale, type Locale } from "@/lib/i18n/locales";
import { getDictionary } from "@/lib/i18n/get-dictionary";

export const dynamicParams = false;

type PageProps = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return gamesMeta.flatMap((game) =>
    ["fa", "en", "hy", "tr"].map((lang) => ({ lang, slug: game.slug }))
  );
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const locale = lang as Locale;
  const game = getGameBySlug(locale, slug);
  if (!game) return {};
  const alternates = buildAlternates(locale, gamePath(game));

  return {
    title: { absolute: game.seoTitle },
    description: game.seoDescription,
    alternates,
    openGraph: {
      title: game.seoTitle,
      description: game.seoDescription,
      url: alternates.canonical,
      type: "website",
    },
  };
}

export default async function GamePage({ params }: PageProps) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang as Locale;
  const game = getGameBySlug(locale, slug);
  if (!game) notFound();
  const dict = getDictionary(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: gameSchemaJson(game) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: gameBreadcrumbSchemaJson(game, {
            home: dict.gameView.breadcrumbHome,
            games: dict.gameView.breadcrumbGames,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: gameFaqSchemaJson(game.faqs) }}
      />
      <GameDetailView game={game} view={dict.gameView} locale={locale} />
    </>
  );
}
