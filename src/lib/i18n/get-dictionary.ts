// src/lib/i18n/get-dictionary.ts
// بارگذار دیکشنری‌ها — import ایستا تا همه محتوا در build با SSG پرندر شود
// (Server Components هستند؛ حجم باندل کلاینت را افزایش نمی‌دهند)
import fa from "./dictionaries/fa";
import en from "./dictionaries/en";
import hy from "./dictionaries/hy";
import tr from "./dictionaries/tr";
import type { Locale } from "./locales";
import type { Dictionary } from "./types";

const dictionaries: Record<Locale, Dictionary> = { fa, en, hy, tr };

/** دیکشنری کامل زبان داده‌شده — فقط در Server Components استفاده شود */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary, Locale };
