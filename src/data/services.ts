import type { Localized } from "./site";
import {
  Clapperboard, Megaphone, PenTool, Globe, Layout, Mail, Magnet, Workflow,
  Search, BarChart3, Share2, Video, Users, Palette,
} from "lucide-react";

export interface Service {
  slug: string;
  icon: typeof Clapperboard;
  featured?: boolean;
  title: Localized;
  desc: Localized;
  benefits: Localized[];
}

export const SERVICES: Service[] = [
  {
    slug: "ai-content",
    icon: Clapperboard,
    featured: true,
    title: { uz: "AI kontent yaratish", en: "AI Content Creation", ru: "AI-создание контента" },
    desc: {
      uz: "Kinodagidek AI video reklamalar va kontent — studiya narxisiz, kunlar ichida.",
      en: "Cinematic AI video ads and content — studio quality without studio costs, delivered in days.",
      ru: "Кинематографичные AI-видео и контент — студийное качество без студийных цен, за считанные дни.",
    },
    benefits: [
      { uz: "Bir mahsulot uchun 10+ kreativ variant", en: "10+ creative variations per product", ru: "10+ креативных вариантов на продукт" },
      { uz: "Kino darajasidagi vizual sifat", en: "Cinema-grade visual quality", ru: "Визуальное качество уровня кино" },
      { uz: "Tez test, tez g'olib kreativ", en: "Fast testing, fast winning creatives", ru: "Быстрые тесты — быстрые креативы-победители" },
    ],
  },
  {
    slug: "short-video",
    icon: Video,
    featured: true,
    title: { uz: "Qisqa video marketing", en: "Short-Form Video Marketing", ru: "Short-form видеомаркетинг" },
    desc: {
      uz: "Reels, TikTok va Shorts uchun ko'riladigan va sotadigan videolar tizimi.",
      en: "A system of videos built to be watched — and to sell — on Reels, TikTok and Shorts.",
      ru: "Система видео для Reels, TikTok и Shorts — которые смотрят и которые продают.",
    },
    benefits: [
      { uz: "Hook-first ssenariylar", en: "Hook-first scripting", ru: "Сценарии от хука" },
      { uz: "Platformaga mos montaj", en: "Platform-native editing", ru: "Монтаж под платформу" },
      { uz: "Doimiy kontent oqimi", en: "A consistent content pipeline", ru: "Стабильный поток контента" },
    ],
  },
  {
    slug: "smm",
    icon: Share2,
    featured: true,
    title: { uz: "SMM — ijtimoiy tarmoqlar", en: "Social Media Marketing", ru: "SMM — соцсети" },
    desc: {
      uz: "Instagram va Telegram'da brendingizni jonli, izchil va sotadigan qilib yuritamiz.",
      en: "We run your Instagram and Telegram — alive, consistent, and built to convert.",
      ru: "Ведём ваш Instagram и Telegram — живо, системно и с фокусом на продажи.",
    },
    benefits: [
      { uz: "Kontent-strategiya va kalendar", en: "Content strategy & calendar", ru: "Контент-стратегия и календарь" },
      { uz: "Telegram — O'zbekiston bozori uchun majburiy kanal", en: "Telegram-first for the Uzbek market", ru: "Telegram-first для рынка Узбекистана" },
      { uz: "Oylik o'sish hisobotlari", en: "Monthly growth reporting", ru: "Ежемесячные отчёты о росте" },
    ],
  },
  {
    slug: "paid-ads",
    icon: Megaphone,
    featured: true,
    title: { uz: "Meta va Google reklama", en: "Meta & Google Ads", ru: "Реклама Meta и Google" },
    desc: {
      uz: "Har bir so'm hisobda: samarali target va kontekst reklama kampaniyalari.",
      en: "Performance campaigns where every dollar is accountable — Meta, Google, and beyond.",
      ru: "Performance-кампании, где каждый доллар под отчётом — Meta, Google и не только.",
    },
    benefits: [
      { uz: "Kreativ testlash tizimi", en: "Systematic creative testing", ru: "Системное тестирование креативов" },
      { uz: "Aniq konversiya kuzatuvi", en: "Clean conversion tracking", ru: "Чистая настройка конверсий" },
      { uz: "ROAS bo'yicha optimizatsiya", en: "ROAS-driven optimization", ru: "Оптимизация по ROAS" },
    ],
  },
  {
    slug: "web-design",
    icon: Globe,
    featured: true,
    title: { uz: "Veb-sayt yaratish", en: "Web Design & Development", ru: "Веб-дизайн и разработка" },
    desc: {
      uz: "Premium, tez va konversiyaga qurilgan zamonaviy saytlar.",
      en: "Premium, fast, conversion-built modern websites.",
      ru: "Премиальные, быстрые сайты, построенные под конверсию.",
    },
    benefits: [
      { uz: "Zamonaviy dizayn tizimi", en: "Modern design system", ru: "Современная дизайн-система" },
      { uz: "Mobil-first va tezkor yuklanish", en: "Mobile-first, fast loading", ru: "Mobile-first и быстрая загрузка" },
      { uz: "SEO asoslari o'rnatilgan", en: "SEO foundations built in", ru: "SEO-основа из коробки" },
    ],
  },
  {
    slug: "landing",
    icon: Layout,
    title: { uz: "Landing sahifalar", en: "Landing Pages", ru: "Лендинги" },
    desc: {
      uz: "Bitta maqsadga qurilgan sahifalar: trafikni mijozga aylantirish.",
      en: "Single-goal pages engineered to turn traffic into leads.",
      ru: "Страницы с одной целью: превращать трафик в заявки.",
    },
    benefits: [
      { uz: "Konversiya-birinchi tuzilma", en: "Conversion-first structure", ru: "Структура от конверсии" },
      { uz: "A/B test uchun tayyor", en: "Ready for A/B testing", ru: "Готовность к A/B-тестам" },
      { uz: "Reklama bilan uyg'un xabar", en: "Message-matched to your ads", ru: "Сообщение, совпадающее с рекламой" },
    ],
  },
  {
    slug: "brand",
    icon: Palette,
    title: { uz: "Brend identifikatsiyasi", en: "Brand Identity", ru: "Айдентика бренда" },
    desc: {
      uz: "Logo, ranglar, uslub — esda qoladigan va ishonch uyg'otadigan brend qiyofasi.",
      en: "Logo, palette, voice — a brand people remember and trust.",
      ru: "Лого, палитра, стиль — бренд, который запоминают и которому доверяют.",
    },
    benefits: [
      { uz: "To'liq brend qo'llanma", en: "Complete brand guidelines", ru: "Полный брендбук" },
      { uz: "Barcha kanallar uchun moslashuv", en: "Adapted for every channel", ru: "Адаптация под все каналы" },
      { uz: "Premium his — birinchi qarashdan", en: "Premium feel at first glance", ru: "Премиальное ощущение с первого взгляда" },
    ],
  },
  {
    slug: "content-strategy",
    icon: PenTool,
    title: { uz: "Kontent strategiya", en: "Content Strategy", ru: "Контент-стратегия" },
    desc: {
      uz: "Nimani, qachon va nega joylash — tasodif emas, tizim.",
      en: "What to post, when and why — a system, not guesswork.",
      ru: "Что, когда и зачем публиковать — система вместо догадок.",
    },
    benefits: [
      { uz: "Kontent ustunlari va seriyalar", en: "Content pillars & series", ru: "Контент-столпы и серии" },
      { uz: "Auditoriya va raqobat tahlili", en: "Audience & competitor analysis", ru: "Анализ аудитории и конкурентов" },
      { uz: "O'lchanadigan KPI'lar", en: "Measurable KPIs", ru: "Измеримые KPI" },
    ],
  },
  {
    slug: "ugc",
    icon: Users,
    title: { uz: "UGC marketing", en: "UGC Marketing", ru: "UGC-маркетинг" },
    desc: {
      uz: "Haqiqiy odamlar ovozidagi kontent — ishonchning eng qisqa yo'li.",
      en: "Content in real people's voices — the shortest path to trust.",
      ru: "Контент голосами реальных людей — кратчайший путь к доверию.",
    },
    benefits: [
      { uz: "Kreator tanlash va boshqarish", en: "Creator sourcing & management", ru: "Подбор и менеджмент креаторов" },
      { uz: "Ssenariy va brif tayyorlash", en: "Scripting & briefing", ru: "Сценарии и брифы" },
      { uz: "Reklamaga tayyor UGC to'plami", en: "Ad-ready UGC library", ru: "UGC-библиотека, готовая к рекламе" },
    ],
  },
  {
    slug: "email",
    icon: Mail,
    title: { uz: "Email marketing", en: "Email Marketing", ru: "Email-маркетинг" },
    desc: {
      uz: "Bazangizni daromadga aylantiradigan avtomatlashtirilgan xatlar.",
      en: "Automated email flows that turn your list into revenue.",
      ru: "Автоматические цепочки, превращающие базу в выручку.",
    },
    benefits: [
      { uz: "Welcome va sotuv zanjirlari", en: "Welcome & sales flows", ru: "Welcome- и продающие цепочки" },
      { uz: "Segmentatsiya va personalizatsiya", en: "Segmentation & personalization", ru: "Сегментация и персонализация" },
      { uz: "Ochilish va konversiya optimizatsiyasi", en: "Open & conversion optimization", ru: "Оптимизация открытий и конверсий" },
    ],
  },
  {
    slug: "leadgen",
    icon: Magnet,
    title: { uz: "Lead generatsiya", en: "Lead Generation", ru: "Лидогенерация" },
    desc: {
      uz: "Doimiy mijoz oqimi: funnel, taklif va trafik bitta tizimda.",
      en: "A steady pipeline: funnel, offer and traffic in one system.",
      ru: "Стабильный поток заявок: воронка, оффер и трафик в одной системе.",
    },
    benefits: [
      { uz: "Taklif (offer) ishlab chiqish", en: "Offer engineering", ru: "Проработка оффера" },
      { uz: "Ko'p bosqichli funnel qurish", en: "Multi-step funnel builds", ru: "Многошаговые воронки" },
      { uz: "CRMga tayyor lead oqimi", en: "CRM-ready lead flow", ru: "Поток лидов, готовый к CRM" },
    ],
  },
  {
    slug: "automation",
    icon: Workflow,
    title: { uz: "Marketing avtomatlashtirish", en: "Marketing Automation", ru: "Автоматизация маркетинга" },
    desc: {
      uz: "Takrorlanadigan ishlarni tizim bajaradi — jamoangiz strategiyaga fokuslanadi.",
      en: "Systems handle the repetitive work — your team focuses on strategy.",
      ru: "Рутину выполняют системы — команда фокусируется на стратегии.",
    },
    benefits: [
      { uz: "Chat-bot va DM avtomatikasi", en: "Chatbot & DM automation", ru: "Чат-боты и автоматизация DM" },
      { uz: "CRM integratsiyalari", en: "CRM integrations", ru: "Интеграции с CRM" },
      { uz: "AI ish jarayonlari", en: "AI-powered workflows", ru: "AI-воркфлоу" },
    ],
  },
  {
    slug: "seo",
    icon: Search,
    title: { uz: "SEO", en: "SEO", ru: "SEO" },
    desc: {
      uz: "Google'da topilish: texnik asos, kontent va obro' bitta rejada.",
      en: "Get found on Google: technical foundation, content and authority in one plan.",
      ru: "Быть найденным в Google: техбаза, контент и авторитет в одном плане.",
    },
    benefits: [
      { uz: "Texnik SEO audit", en: "Technical SEO audit", ru: "Технический SEO-аудит" },
      { uz: "Kalit so'z va kontent rejasi", en: "Keyword & content plan", ru: "План ключей и контента" },
      { uz: "Lokal SEO (Google Maps)", en: "Local SEO (Google Maps)", ru: "Локальное SEO (Google Maps)" },
    ],
  },
  {
    slug: "analytics",
    icon: BarChart3,
    title: { uz: "Analitika va CRO", en: "Analytics & CRO", ru: "Аналитика и CRO" },
    desc: {
      uz: "Raqamlar nima deyayotganini bilamiz — va konversiyani tinimsiz oshiramiz.",
      en: "Know what the numbers are saying — and raise conversion relentlessly.",
      ru: "Понимаем, что говорят цифры — и системно поднимаем конверсию.",
    },
    benefits: [
      { uz: "To'liq kuzatuv sozlamasi", en: "Full tracking setup", ru: "Полная настройка аналитики" },
      { uz: "Konversiya darajasi optimizatsiyasi", en: "Conversion-rate optimization", ru: "Оптимизация конверсии" },
      { uz: "Oylik tushunarli hisobotlar", en: "Monthly plain-language reports", ru: "Ежемесячные понятные отчёты" },
    ],
  },
];
