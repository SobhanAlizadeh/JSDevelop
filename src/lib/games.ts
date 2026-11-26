// src/lib/games.ts
// ساختار ثابت بازی‌های موبایل JSDevelop (استودیو «جی اس دولپ» در کافه بازار) —
// محتوای متنی هر بازی per-locale در src/lib/i18n/dictionaries/*.ts نگهداری می‌شود
// و با getGame() / getGamesWithContent() ادغام می‌شود.
// همه توضیحات گیم‌پلی از شعارهای رسمی صفحات کافه بازار گرفته شده‌اند.

import { siteConfig } from "@/lib/metadata";
import { getDictionary, type Locale } from "@/lib/i18n/get-dictionary";
import type { GameContent } from "@/lib/i18n/types";

/** لینک صفحه توسعه‌دهنده در کافه بازار */
export const bazaarDeveloperUrl = "https://cafebazaar.ir/developer/800257205013";
export const bazaarDeveloperLabel = "cafebazaar.ir/developer/800257205013";

export interface GameMeta {
  slug: string;
  icon: string;
  /** کلید دیکشنری برای محتوای این بازی */
  dictKey: "tarkib2048" | "duelQuiz" | "novaFusion" | "pezhvak";
  domain: string;
  url: string;
  /** متن انگلیسی تصویر اشتراک‌گذاری — مستقل از زبان */
  ogTitle: string;
  ogSubtitle: string;
}

export const gamesMeta: GameMeta[] = [
  {
    slug: "tarkib-2048",
    icon: "blocks",
    dictKey: "tarkib2048",
    domain: "cafebazaar.ir/app/com.tarkib2048.game",
    url: "https://cafebazaar.ir/app/com.tarkib2048.game",
    ogTitle: "Tarkib 2048",
    ogSubtitle: "Merge Tiles • 40 Levels • Daily Challenge",
  },
  {
    slug: "duel-quiz",
    icon: "swords",
    dictKey: "duelQuiz",
    domain: "cafebazaar.ir/app/ir.parsiquiz.game",
    url: "https://cafebazaar.ir/app/ir.parsiquiz.game",
    ogTitle: "Duel — Persian Two-Player Quiz",
    ogSubtitle: "Thousands of Persian Questions • Fortune Wheel • Weekly League",
  },
  {
    slug: "nova-fusion",
    icon: "atom",
    dictKey: "novaFusion",
    domain: "cafebazaar.ir/app/ir.galaxygames.nova",
    url: "https://cafebazaar.ir/app/ir.galaxygames.nova",
    ogTitle: "Nova — Cosmic Fusion Reactor",
    ogSubtitle: "Place Falling Bodies • Chain Fusion • Light Up Your Galaxy",
  },
  {
    slug: "pezhvak",
    icon: "audio-waveform",
    dictKey: "pezhvak",
    domain: "cafebazaar.ir/app/ir.pezhvak.game",
    url: "https://cafebazaar.ir/app/ir.pezhvak.game",
    ogTitle: "Pezhvak — Echo Survival",
    ogSubtitle: "Sonar in the Dark Ocean • Follow the Echo • Survive the Hunters",
  },
];

/** بازی کامل (ساختار + محتوای زبان داده‌شده) — همان شکل قدیمی Game */
export interface Game extends GameMeta, GameContent {}

export function getGameBySlug(locale: Locale, slug: string): Game | undefined {
  const meta = gamesMeta.find((g) => g.slug === slug);
  if (!meta) return undefined;
  const content = getDictionary(locale).games[meta.dictKey];
  return { ...meta, ...content };
}

/** همه بازی‌های کامل به ترتیب ساختاری */
export function getGamesWithContent(locale: Locale): Game[] {
  return gamesMeta.map((meta) => ({
    ...meta,
    ...getDictionary(locale).games[meta.dictKey],
  }));
}

/** مسیر کامل صفحه اختصاصی بازی */
export function gamePath(game: Pick<GameMeta, "slug">): string {
  return `/games/${game.slug}`;
}

// اسکیمای VideoGame برای صفحه اختصاصی هر بازی — بدون invent کردن رتبه/قیمت
export function gameSchemaJson(game: Game): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: game.title,
    url: game.url,
    description: game.tagline,
    genre: game.badge.replace(/^[^ ]+ /, ""),
    gamePlatform: ["Android"],
    platform: ["Android"],
    operatingSystem: "Android",
    applicationCategory: "GameApplication",
    inLanguage: "fa",
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  });
}

// اسکیمای ItemList برای سکشن بازی‌ها و صفحه /games — بدون invent قیمت
export function gamesListSchemaJson(locale: Locale): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${siteConfig.name} — ${getDictionary(locale).footer.gamesTitle}`,
    itemListElement: getGamesWithContent(locale).map((game, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "VideoGame",
        name: game.title,
        url: game.url,
        description: game.tagline,
        genre: game.badge.replace(/^[^ ]+ /, ""),
        gamePlatform: ["Android"],
        operatingSystem: "Android",
        applicationCategory: "GameApplication",
        publisher: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.url,
        },
      },
    })),
  });
}

// اسکیمای BreadcrumbList — مسیر: خانه ← بازی‌ها ← بازی
export function gameBreadcrumbSchemaJson(
  game: Game,
  labels: { home: string; games: string }
): string {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: labels.home, item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: labels.games, item: `${siteConfig.url}/games` },
      { "@type": "ListItem", position: 3, name: game.title, item: `${siteConfig.url}${gamePath(game)}` },
    ],
  });
}

// اسکیمای FAQPage محتوای صفحه اختصاصی هر بازی — مطابق خط‌مشی گوگل متن کامل تکرار می‌شود
export function gameFaqSchemaJson(faqs: GameContent["faqs"]): string {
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
