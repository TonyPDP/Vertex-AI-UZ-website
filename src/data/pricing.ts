import type { Localized } from "./site";

/** Starting prices — final scope agreed on the strategy call. Adjust freely. */
export interface Plan {
  slug: string;
  price: string;
  popular?: boolean;
  name: Localized;
  tagline: Localized;
  features: Localized[];
}

export const PLANS: Plan[] = [
  {
    slug: "starter",
    price: "$390",
    name: { uz: "Starter", en: "Starter", ru: "Starter" },
    tagline: {
      uz: "Video kontent bilan boshlash uchun",
      en: "To get started with video content",
      ru: "Чтобы начать с видео-контента",
    },
    features: [
      { uz: "Oyiga 8 ta AI video (Reels formatida)", en: "8 AI videos / month (Reels-ready)", ru: "8 AI-видео в месяц (формат Reels)" },
      { uz: "Ssenariy + montaj + subtitrlar", en: "Scripting + editing + captions", ru: "Сценарии + монтаж + субтитры" },
      { uz: "Oylik kontent kalendari", en: "Monthly content calendar", ru: "Месячный контент-календарь" },
      { uz: "Asosiy natija hisobotlari", en: "Basic performance report", ru: "Базовый отчёт по результатам" },
    ],
  },
  {
    slug: "growth",
    price: "$890",
    popular: true,
    name: { uz: "Growth", en: "Growth", ru: "Growth" },
    tagline: {
      uz: "To'liq SMM + kontent tizimi",
      en: "Full SMM + content system",
      ru: "Полная система SMM + контент",
    },
    features: [
      { uz: "Oyiga 16 ta AI video + statik postlar", en: "16 AI videos / month + static posts", ru: "16 AI-видео в месяц + статичные посты" },
      { uz: "Instagram + Telegram to'liq yuritish", en: "Full Instagram + Telegram management", ru: "Полное ведение Instagram + Telegram" },
      { uz: "Kontent strategiya va oylik reja", en: "Content strategy & monthly plan", ru: "Контент-стратегия и месячный план" },
      { uz: "Kengaytirilgan analitika hisoboti", en: "Extended analytics report", ru: "Расширенная аналитика" },
      { uz: "Ustuvor aloqa (24 soat ichida javob)", en: "Priority communication (24h replies)", ru: "Приоритетная связь (ответ за 24ч)" },
    ],
  },
  {
    slug: "scale",
    price: "$1,900",
    name: { uz: "Scale", en: "Scale", ru: "Scale" },
    tagline: {
      uz: "Kontent + reklama + sayt: to'liq o'sish",
      en: "Content + ads + web: full growth",
      ru: "Контент + реклама + сайт: полный рост",
    },
    features: [
      { uz: "Growth tarifidagi hammasi", en: "Everything in Growth", ru: "Всё из Growth" },
      { uz: "Meta/Google reklama boshqaruvi", en: "Meta/Google ads management", ru: "Ведение рекламы Meta/Google" },
      { uz: "Landing yoki sayt yaxshilash", en: "Landing page or site optimization", ru: "Лендинг или оптимизация сайта" },
      { uz: "Lead-funnel qurish va avtomatlashtirish", en: "Lead funnel & automation", ru: "Лид-воронка и автоматизация" },
      { uz: "Haftalik strategik qo'ng'iroqlar", en: "Weekly strategy calls", ru: "Еженедельные стратегические созвоны" },
    ],
  },
];
