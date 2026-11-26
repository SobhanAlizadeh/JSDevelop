import type { Metadata } from "next";

// مقادیر سازمانی مستقل از زبان — متن‌های زبانی per-locale در
// src/lib/i18n/dictionaries/*.ts نگهداری می‌شوند
export const siteConfig = {
  name: "JSDevelop",
  url: "https://jsdevelop.ir",
  twitter: "@jsdevelop",
  email: "customers@jsdevelop.ir",
  phone: "+989229033102",
  address: "تهران، خیابان شریعتی، میرداماد، پلاک ۹۱۱",
  founded: "2009",
};

// کد تأیید سرچ کنسول از متغیر محیطی خوانده می‌شود —
// کافی است GOOGLE_SITE_VERIFICATION یا YANDEX_VERIFICATION را در env ست کنید
export const verification: Metadata["verification"] = {
  ...(process.env.GOOGLE_SITE_VERIFICATION && {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  }),
  ...(process.env.YANDEX_VERIFICATION && {
    yandex: process.env.YANDEX_VERIFICATION,
  }),
};
