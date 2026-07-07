import type { Localized } from "./site";

/**
 * ⚠️ PLACEHOLDERS — replace with real client quotes (with written permission)
 * before launch. Do not ship invented testimonials.
 */
export interface Testimonial {
  quote: Localized;
  author: Localized;
  role: Localized;
  placeholder?: boolean;
}

const ALL_TESTIMONIALS: Testimonial[] = [
  {
    quote: {
      uz: "[PLACEHOLDER] Birinchi videolar bir hafta ichida tayyor bo'ldi — sifat kutganimizdan ancha yuqori. Endi barcha kontentimizni Vertex qiladi.",
      en: "[PLACEHOLDER] First videos were ready within a week — quality far beyond what we expected. Vertex now does all our content.",
      ru: "[PLACEHOLDER] Первые видео были готовы за неделю — качество сильно выше ожиданий. Теперь весь наш контент делает Vertex.",
    },
    author: { uz: "Mijoz ismi", en: "Client name", ru: "Имя клиента" },
    role: { uz: "Biznes egasi, Toshkent", en: "Business owner, Tashkent", ru: "Владелец бизнеса, Ташкент" },
    placeholder: true,
  },
  {
    quote: {
      uz: "[PLACEHOLDER] Ular shunchaki video emas, tizim qurishdi: kontent, joylash, tahlil. Natijani raqamda ko'ramiz.",
      en: "[PLACEHOLDER] They built a system, not just videos: content, distribution, analytics. We see results in numbers.",
      ru: "[PLACEHOLDER] Они построили систему, а не просто видео: контент, дистрибуция, аналитика. Результат виден в цифрах.",
    },
    author: { uz: "Mijoz ismi", en: "Client name", ru: "Имя клиента" },
    role: { uz: "Marketing rahbari", en: "Head of Marketing", ru: "Руководитель маркетинга" },
    placeholder: true,
  },
  {
    quote: {
      uz: "[PLACEHOLDER] Tezlik hayratlanarli: g'oyadan tayyor reklamagacha — ikki kun. An'anaviy agentlik bilan bu bir oy edi.",
      en: "[PLACEHOLDER] The speed is unreal: idea to finished ad in two days. With a traditional agency it took a month.",
      ru: "[PLACEHOLDER] Скорость нереальная: от идеи до готовой рекламы — два дня. С обычным агентством это занимало месяц.",
    },
    author: { uz: "Mijoz ismi", en: "Client name", ru: "Имя клиента" },
    role: { uz: "Asoschi, e-commerce", en: "Founder, e-commerce", ru: "Основатель, e-commerce" },
    placeholder: true,
  },
];

/** Only verified quotes are rendered; the section hides itself while empty. */
export const TESTIMONIALS = ALL_TESTIMONIALS.filter((t) => !t.placeholder);
