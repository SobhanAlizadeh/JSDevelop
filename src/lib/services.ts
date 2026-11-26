// src/lib/services.ts
// ساختار ثابت خدمات (آیکون + نمونه‌کارها) — متن‌ها per-locale در دیکشنری‌ها
// (src/lib/i18n/dictionaries/*.ts) با کلید آیکون نگهداری می‌شوند.
// ترتیب این آرایه = ترتیب نمایش کارت‌ها در ServicesSection و کاتالوگ اسکیما.

import type { RelatedProject } from "@/lib/i18n/types";

export interface ServiceMeta {
  icon: string;
  hasWorkflows?: boolean;
  relatedProjects?: RelatedProject[];
}

export const servicesMeta: ServiceMeta[] = [
  {
    icon: "workflow",
    hasWorkflows: true, // دیتای ویترین با کلیک lazy لود می‌شود (کاهش باندل اولیه)
  },
  {
    icon: "box",
    relatedProjects: [
      { name: "JSDevelop", image: "/images/JSD.webp", link: "/" },
      {
        name: "Canoon",
        image: "/images/canoon.webp",
        link: "https://camera-webgi.vercel.app/",
      },
    ],
  },
  {
    icon: "search",
    relatedProjects: [
      { name: "Takrah", image: "/images/takrah.webp", link: "https://takrah.vercel.app/" },
      { name: "JSDevelop", image: "/images/JSD.webp", link: "https://jsdevelop.ir" },
      { name: "Cyrus Law", image: "/images/cyruslaw.webp", link: "https://cyruslaw.net/" },
      { name: "Virtual Hospital", image: "/images/virtualhospital.webp", link: "https://virtualhospital.ir/" },
    ],
  },
  {
    icon: "bar-chart-3",
    relatedProjects: [
      { name: "Mega Card", image: "/images/megacard.webp", link: "https://megacard.tr.co/" },
      { name: "Visual Ads", image: "/images/visualads.webp", link: "https://visualads.com/" },
    ],
  },
  {
    icon: "share-2",
    relatedProjects: [
      { name: "SunTeam", image: "/images/sunteam.webp", link: "https://sunteam-mlm.com/" },
      { name: "Soranto", image: "/images/soranto.webp", link: "https://soranto.com/" },
    ],
  },
  {
    icon: "trending-up",
    relatedProjects: [
      { name: "Amaze Deals", image: "/images/amaze-deals.webp", link: "https://amaze-deals.vercel.app/" },
      { name: "Bootimar", image: "/images/bootimar.webp", link: "https://bootimar.com/" },
      { name: "Navaran", image: "/images/navaran.webp", link: "https://navaran.com/" },
    ],
  },
  {
    icon: "globe",
    relatedProjects: [
      { name: "Hotelyar", image: "/images/hotelyar.webp", link: "https://hotelyar.com/" },
      { name: "Liftino", image: "/images/liftino.webp", link: "https://liftino.ir/" },
      { name: "Cyrus Law", image: "/images/cyruslaw.webp", link: "https://cyruslaw.net/" },
      { name: "Virtual Hospital", image: "/images/virtualhospital.webp", link: "https://virtualhospital.ir/" },
    ],
  },
  {
    icon: "code-2",
    relatedProjects: [
      { name: "Virtual Hospital", image: "/images/virtualhospital.webp", link: "https://virtualhospital.ir/" },
      { name: "Wallet Crypto", image: "/images/wallet-crypto.webp", link: "https://wallet-crypto.eu/" },
      { name: "Daap App", image: "/images/daapapp.webp", link: "https://daapapp.com/" },
    ],
  },
  {
    icon: "smartphone",
    relatedProjects: [
      { name: "Daap App", image: "/images/daapapp.webp", link: "https://daapapp.com/" },
      { name: "Papachi Kids", image: "/images/papachikids.webp", link: "https://www.papachikids.com/" },
    ],
  },
  {
    icon: "pen-tool",
    relatedProjects: [
      { name: "Soranto", image: "/images/soranto.webp", link: "https://soranto.com/" },
      { name: "Visual Ads", image: "/images/visualads.webp", link: "https://visualads.com/" },
    ],
  },
  {
    icon: "file-text",
    relatedProjects: [
      { name: "Soranto", image: "/images/soranto.webp", link: "https://soranto.com/" },
      { name: "Takrah", image: "/images/takrah.webp", link: "https://takrah.vercel.app/" },
    ],
  },
  {
    icon: "palette",
    relatedProjects: [
      { name: "Visual Ads", image: "/images/visualads.webp", link: "https://visualads.com/" },
      { name: "Mega Card", image: "/images/megacard.webp", link: "https://megacard.tr.co/" },
    ],
  },
];
