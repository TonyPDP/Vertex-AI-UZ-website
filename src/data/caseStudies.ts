import type { Localized } from "./site";

/**
 * ⚠️ HONESTY NOTE — READ BEFORE LAUNCH
 * The first case study uses REAL numbers (the founder's published films).
 * The other two are PLACEHOLDERS marked [PLACEHOLDER] — replace them with
 * real client results (with permission) before going live. Publishing
 * invented client results will destroy trust if discovered — and it gets
 * discovered. Real small numbers beat fake big ones.
 */

export interface CaseStudy {
  slug: string;
  industry: Localized;
  metric: string;
  metricLabel: Localized;
  challenge: Localized;
  solution: Localized;
  results: Localized[];
  before: string;
  after: string;
  placeholder?: boolean;
}

const ALL_CASE_STUDIES: CaseStudy[] = [
  {
    slug: "organic-reach",
    industry: { uz: "Kontent / Media", en: "Content / Media", ru: "Контент / Медиа" },
    metric: "2.7M+",
    metricLabel: { uz: "organik ko'rishlar", en: "organic views", ru: "органических просмотров" },
    challenge: {
      uz: "Nol byudjet bilan noldan auditoriya yig'ish va AI kontentning kuchini isbotlash.",
      en: "Build an audience from zero with zero ad budget — and prove AI content can win attention at scale.",
      ru: "Собрать аудиторию с нуля без рекламного бюджета — и доказать, что AI-контент выигрывает внимание в масштабе.",
    },
    solution: {
      uz: "Hook-first AI video tizimi: kuchli birinchi 3 soniya, seriyali format, mahalliy madaniyatga mos hikoyalar.",
      en: "A hook-first AI video system: strong first 3 seconds, serial formats, locally-rooted storytelling.",
      ru: "Hook-first система AI-видео: сильные первые 3 секунды, серийные форматы, локальный сторителлинг.",
    },
    results: [
      { uz: "1.9M ko'rish — bitta film", en: "1.9M views on a single film", ru: "1.9M просмотров у одного фильма" },
      { uz: "748K ko'rish — ikkinchi film", en: "748K views on a second film", ru: "748K просмотров у второго фильма" },
      { uz: "100% organik — reklama sarfisiz", en: "100% organic — zero ad spend", ru: "100% органика — ноль рекламных затрат" },
    ],
    before: "0",
    after: "2.7M+",
  },
  {
    slug: "local-fnb",
    industry: { uz: "[PLACEHOLDER] Restoran / F&B", en: "[PLACEHOLDER] Restaurant / F&B", ru: "[PLACEHOLDER] Ресторан / F&B" },
    metric: "×3",
    metricLabel: { uz: "video qamrovi o'sishi", en: "video reach growth", ru: "рост охватов видео" },
    challenge: {
      uz: "Yaxshi mahsulot, lekin ijtimoiy tarmoqda ko'rinmas — video kontent umuman yo'q edi.",
      en: "Great product, invisible online — no video presence at all.",
      ru: "Отличный продукт, но невидим онлайн — видео-контента не было вовсе.",
    },
    solution: {
      uz: "Oylik AI video paketi: mahsulot kadrlari kinodagidek reklamalarga aylantirildi, Reels + Telegram'da joylandi.",
      en: "A monthly AI video package: product shots turned into cinematic ads, distributed on Reels + Telegram.",
      ru: "Месячный пакет AI-видео: продуктовые кадры превращены в кинематографичную рекламу, дистрибуция в Reels + Telegram.",
    },
    results: [
      { uz: "Qamrov 3 baravar oshdi", en: "Reach tripled", ru: "Охваты выросли в 3 раза" },
      { uz: "Video orqali yangi buyurtmalar", en: "New orders attributed to video", ru: "Новые заказы с видео" },
      { uz: "Doimiy oylik kontent oqimi", en: "A consistent monthly content pipeline", ru: "Стабильный месячный поток контента" },
    ],
    before: "~2K",
    after: "~6K+",
    placeholder: true,
  },
  {
    slug: "ecom-launch",
    industry: { uz: "[PLACEHOLDER] E-commerce", en: "[PLACEHOLDER] E-commerce", ru: "[PLACEHOLDER] E-commerce" },
    metric: "12+",
    metricLabel: { uz: "test qilingan kreativlar / oy", en: "creatives tested / month", ru: "креативов в тесте / месяц" },
    challenge: {
      uz: "Reklama kreativlari qimmat va sekin ishlab chiqilardi — test qilish deyarli imkonsiz edi.",
      en: "Ad creatives were slow and expensive to produce — real testing was impossible.",
      ru: "Креативы делались долго и дорого — полноценные тесты были невозможны.",
    },
    solution: {
      uz: "AI kreativ konveyeri: har oy o'nlab variant, g'oliblar target reklamada kengaytirildi.",
      en: "An AI creative pipeline: dozens of variations monthly, winners scaled in paid.",
      ru: "AI-конвейер креативов: десятки вариантов ежемесячно, победители масштабируются в платном трафике.",
    },
    results: [
      { uz: "Kreativ narxi ~70% arzonlashdi", en: "~70% lower creative cost", ru: "Креатив дешевле на ~70%" },
      { uz: "Haftalik test sikli yo'lga qo'yildi", en: "Weekly testing cadence established", ru: "Налажен еженедельный цикл тестов" },
      { uz: "G'olib kreativlar ROASni oshirdi", en: "Winning creatives lifted ROAS", ru: "Креативы-победители подняли ROAS" },
    ],
    before: "1–2",
    after: "12+",
    placeholder: true,
  },
];

/** Only real, verified cases are rendered. Flip placeholder:false as real results land. */
export const CASE_STUDIES = ALL_CASE_STUDIES.filter((c) => !c.placeholder);
