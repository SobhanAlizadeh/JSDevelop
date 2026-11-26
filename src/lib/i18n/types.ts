// src/lib/i18n/types.ts
// تایپ دیکشنری — همه زبان‌ها باید دقیقاً همین ساختار را داشته باشند
// تا در زمان build اگر ترجمه‌ای جا افتاد، build خطا بدهد (نه در production)

import type { Locale } from "./locales";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface FeatureDetailed {
  title: string;
  text: string;
}

/** محتوای کاملاً محلی‌شده هر محصول (صفحه اختصاصی + کارت صفحه اصلی) */
export interface ProductContent {
  title: string;
  badge: string;
  /** توضیح کارت صفحه اصلی */
  description: string;
  features: string[];
  cta: string;
  /** عنوان تگ <title> — کامل و کلمه‌کلیدی (بدون template) */
  seoTitle: string;
  seoDescription: string;
  h1: string;
  /** پاراگراف معرفی بالای صفحه اختصاصی */
  intro: string[];
  featuresDetailed: FeatureDetailed[];
  audiences: string[];
  faqs: FaqItem[];
  /** کلمه‌کلیدی اصلی برای انکرتکست داخلی */
  primaryKeyword: string;
}

/** محتوای کاملاً محلی‌شده هر بازی */
export interface GameContent {
  title: string;
  shortTitle: string;
  /** ژانر */
  badge: string;
  /** شعار رسمی بازی در کافه بازار */
  tagline: string;
  description: string;
  features: string[];
  cta: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  intro: string[];
  featuresDetailed: FeatureDetailed[];
  audiences: string[];
  faqs: FaqItem[];
  primaryKeyword: string;
}

export interface RelatedProject {
  name: string;
  image: string;
  link: string;
}

export interface Dictionary {
  /** متاهای سطح سایت برای این زبان */
  meta: {
    /** تایتل پیش‌فرض صفحه اصلی (بدون template) */
    title: string;
    description: string;
    keywords: string[];
  };
  /** اسکیمای ProfessionalService در layout */
  schema: {
    alternateName: string;
    catalogName: string;
    /** ترتیب دقیقاً مطابق src/lib/services.ts */
    catalogServices: string[];
  };
  layout: {
    skipToContent: string;
  };
  header: {
    navServices: string;
    navProducts: string;
    navGames: string;
    navAbout: string;
    navContact: string;
    startProject: string;
    /** aria برای دکمه سوییچر زبان */
    languageAria: string;
  };
  footer: {
    blurb: string;
    servicesTitle: string;
    web: string;
    seo: string;
    automation: string;
    ads: string;
    faq: string;
    about: string;
    contact: string;
    productsTitle: string;
    ourProducts: string;
    school: string;
    clinic: string;
    gamesTitle: string;
    allGames: string;
    rights: string;
  };
  hero: {
    badge: string;
    h1Start: string;
    h1Highlight: string;
    h1End: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustItems: string[];
  };
  stats: {
    items: { value: string; label: string }[];
  };
  services: {
    kicker: string;
    title: string;
    subtitle: string;
    /** عنوان/توضیح هر خدمت — کلید = آیکون در src/lib/services.ts */
    items: Record<string, { title: string; description: string }>;
    /** متن‌های ServiceCard */
    askConsultation: string;
    viewPortfolio: string;
    /** متن‌های ProjectModal */
    modal: {
      close: string;
      subtitleWorkflows: string;
      subtitleBoth: string;
      subtitleProjects: string;
      sampleWorkflows: string;
      executedProjects: string;
      viewProject: string;
      viewDetails: string;
      similarAutomation: string;
      similarProject: string;
      freeConsultation: string;
    };
  };
  productsSection: {
    kicker: string;
    title: string;
    subtitle: string;
    detailsCta: string;
    bottomText: string;
    bottomCta: string;
  };
  gamesSection: {
    kicker: string;
    title: string;
    subtitle: string;
    detailsCta: string;
    bottomText: string;
    pageCta: string;
    bazaarCta: string;
  };
  about: {
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    founderName: string;
    founderRole: string;
    partners: string;
  };
  faq: {
    kicker: string;
    title: string;
    subtitle: string;
    whatsappCta: string;
    items: FaqItem[];
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    addressTitle: string;
    addressCta: string;
    phoneTitle: string;
    phoneCta: string;
    emailTitle: string;
    emailCta: string;
    whatsappTitle: string;
    whatsappValue: string;
    whatsappCta: string;
    hoursTitle: string;
    hoursText: string;
    responseTitle: string;
    responseText: string;
    waButton: string;
    waNote: string;
    /** متن پیش‌فرض پیام واتساپ (URL-encoded بعداً در کامپوننت) */
    waMessage: string;
  };
  /** رابط صفحه اختصاصی محصول */
  productView: {
    breadcrumbHome: string;
    breadcrumbProducts: string;
    featuresLabel: string;
    audiencesTitle: string;
    faqPrefix: string;
    readyTitle: string;
    readyText: string;
    consultationCta: string;
    supportNote: string;
  };
  /** رابط صفحه اختصاصی بازی */
  gameView: {
    breadcrumbHome: string;
    breadcrumbGames: string;
    featuresLabel: string;
    audiencesTitle: string;
    faqPrefix: string;
    otherGamesTitle: string;
    finalTitle: string;
    finalText: string;
    customCta: string;
  };
  /** محتوای کامل هر محصول — کلید = dictKey در src/lib/products.ts */
  products: Record<"schoolManagement" | "clinicAiAssistant", ProductContent>;
  /** صفحه /games */
  gamesPage: {
    badge: string;
    h1: string;
    intro: string[];
    developerCta: string;
    studioTitle: string;
    studio: string[];
    ctaTitle: string;
    ctaText: string;
    customCta: string;
    breadcrumbHome: string;
    breadcrumbGames: string;
  };
  /** محتوای کامل هر بازی — کلید = dictKey در src/lib/games.ts */
  games: Record<
    "tarkib2048" | "duelQuiz" | "novaFusion" | "pezhvak",
    GameContent
  >;
}

export type { Locale };
